use super::*;
use std::{
    sync::{
        atomic::{AtomicBool, Ordering},
        Arc,
    },
    time::{Duration, Instant},
};
use windows::{
    core::Result,
    Win32::{
        Media::Audio::{Endpoints::IAudioEndpointVolume, *},
        System::Com::*,
    },
};

// One loopback worker per active Party Time session. No microphone or recording.
pub struct Audio(Arc<AtomicBool>);
impl Drop for Audio {
    fn drop(&mut self) {
        self.0.store(false, Ordering::Release)
    }
}
impl Audio {
    pub fn start(w: WebviewWindow) -> Self {
        let a = Arc::new(AtomicBool::new(true));
        let active = a.clone();
        std::thread::spawn(move || unsafe {
            if CoInitializeEx(None, COINIT_MULTITHREADED).is_err() {
                return;
            }
            while active.load(Ordering::Acquire) {
                if stream(&w, &active).is_err() && active.load(Ordering::Acquire) {
                    send(
                        &w,
                        json!({"action":"audio","frame":{"status":"unsupported","playing":false}}),
                    );
                    std::thread::sleep(Duration::from_secs(2));
                }
            }
            CoUninitialize();
        });
        Self(a)
    }
}
unsafe fn endpoint(device: &IMMDevice) -> Result<Vec<u16>> {
    let p = device.GetId()?;
    let id = p.as_wide().to_vec();
    CoTaskMemFree(Some(p.0.cast()));
    Ok(id)
}
unsafe fn stream(w: &WebviewWindow, active: &AtomicBool) -> Result<()> {
    let devices: IMMDeviceEnumerator = CoCreateInstance(&MMDeviceEnumerator, None, CLSCTX_ALL)?;
    let device = devices.GetDefaultAudioEndpoint(eRender, eMultimedia)?;
    let id = endpoint(&device)?;
    let client: IAudioClient = device.Activate(CLSCTX_ALL, None)?;
    let volume: IAudioEndpointVolume = device.Activate(CLSCTX_ALL, None)?;
    let fmt = client.GetMixFormat()?;
    let channels = (*fmt).nChannels as usize;
    let rate = (*fmt).nSamplesPerSec as f64;
    let float = (*fmt).wBitsPerSample == 32
        && ((*fmt).wFormatTag == 3
            || ((*fmt).wFormatTag == 65534
                && (*fmt).cbSize >= 22
                && *fmt.cast::<u8>().add(24) == 3));
    let result = client.Initialize(
        AUDCLNT_SHAREMODE_SHARED,
        AUDCLNT_STREAMFLAGS_LOOPBACK,
        1_000_000,
        0,
        fmt,
        None,
    );
    CoTaskMemFree(Some(fmt.cast()));
    result?;
    if !float || channels == 0 || rate == 0. {
        return Err(windows::core::Error::from_hresult(windows::core::HRESULT(
            -1,
        )));
    }
    let capture: IAudioCaptureClient = client.GetService()?;
    client.Start()?;
    let start = Instant::now();
    let mut last = 0;
    let mut meter = Meter::default();
    let mut was = true;
    while active.load(Ordering::Acquire) {
        std::thread::sleep(Duration::from_millis(30));
        let now = start.elapsed().as_millis() as i64 + 2000;
        if now - last >= 1800 {
            last = now;
            if endpoint(&devices.GetDefaultAudioEndpoint(eRender, eMultimedia)?)? != id {
                break;
            }
        }
        while capture.GetNextPacketSize()? > 0 {
            let (mut bytes, mut count, mut flags) = (std::ptr::null_mut(), 0, 0);
            capture.GetBuffer(&mut bytes, &mut count, &mut flags, None, None)?;
            if flags & 2 == 0 && !bytes.is_null() {
                meter.push(
                    std::slice::from_raw_parts(bytes.cast::<f32>(), count as usize * channels),
                    channels,
                    rate,
                    now,
                );
            }
            capture.ReleaseBuffer(count)?;
        }
        let muted = volume.GetMute()?.as_bool() || volume.GetMasterVolumeLevelScalar()? < 0.0001;
        let playing = meter.playing(now, muted);
        if (was || playing) && active.load(Ordering::Acquire) {
            let [bass, mid, high, l, r] = meter.bands;
            let frame = if playing {
                json!({"status":"playing","playing":true,"beat":meter.hit,"bpm":meter.bpm,"energy":meter.energy,"bass":bass,"mid":mid,"high":high,"vuLeft":l,"vuRight":r})
            } else {
                json!({"status":"idle","playing":false,"beat":false,"energy":0,"bpm":0,"bass":0,"mid":0,"high":0,"vuLeft":0,"vuRight":0})
            };
            send(w, json!({"action":"audio","frame":frame}));
            meter.hit = false;
        }
        was = playing;
    }
    client.Stop()
}

#[derive(Default)]
struct Meter {
    low: f64,
    smooth: f64,
    average: f64,
    peak: f64,
    bpm: f64,
    energy: f64,
    bands: [f64; 5],
    sound: i64,
    beat: i64,
    duration: f64,
    hit: bool,
}
impl Meter {
    fn playing(&mut self, now: i64, mute: bool) -> bool {
        if mute || now - self.sound > 340 {
            self.duration = 0.;
            self.hit = false;
        }
        self.duration >= 0.24
    }
    fn push(&mut self, s: &[f32], ch: usize, rate: f64, now: i64) {
        let n = (s.len() / ch) as f64;
        let mut a = [0.; 5];
        let alpha = |freq: f64| 1. - (-std::f64::consts::TAU * freq / rate).exp();
        let (slow, fast) = (alpha(170.), alpha(2400.));
        for frame in s.chunks_exact(ch) {
            let x = frame[0] as f64;
            let y = frame[1.min(ch - 1)] as f64;
            let v = (x + y) * 0.5;
            self.low += slow * (v - self.low);
            self.smooth += fast * (v - self.smooth);
            for (i, sample) in [self.low, self.smooth - self.low, v - self.smooth, x, y]
                .into_iter()
                .enumerate()
            {
                a[i] += sample * sample
            }
        }
        let rms = ((a[3] + a[4]) / (2. * n)).sqrt();
        if !rms.is_finite() || rms < 0.0008 {
            return;
        }
        if now - self.sound > 340 {
            self.duration = 0.;
            self.average = 0.;
            self.peak = 0.;
            self.bpm = 0.;
            self.beat = -1000;
        }
        self.sound = now;
        self.duration += (n / rate).min(0.12);
        self.peak = (self.peak * 0.96).max(0.012).max(rms);
        self.energy = rms / self.peak;
        self.bands = a.map(|v| ((v / n).sqrt() / self.peak).min(1.));
        let level = 0.6 * (a[0] / n).sqrt() + 0.4 * rms;
        let gap = now - self.beat;
        if level > self.average * 1.13 && gap >= 245 {
            if (300..=1000).contains(&gap) {
                self.bpm = if self.bpm == 0. {
                    60000. / gap as f64
                } else {
                    self.bpm * 0.75 + 15000. / gap as f64
                }
            }
            self.hit = true;
            self.beat = now;
        }
        self.average += 0.23 * (level - self.average);
    }
}
#[test]
fn gate() {
    let mut m = Meter::default();
    for i in 0..10 {
        m.push(&[0.0; 2880], 2, 48000., 2000 + i * 30);
    }
    assert!(!m.playing(2300, false));
    for i in 0..10 {
        m.push(&[0.08; 2880], 2, 48000., 2300 + i * 30);
    }
    assert!(m.playing(2600, false) && m.hit);
    assert!(!m.playing(2600, true));
    assert!(!m.playing(3000, false));
}
