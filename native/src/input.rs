use super::*;
use std::{
    mem::{size_of, zeroed},
    ptr::null_mut,
    time::{Duration, Instant},
};
use windows_sys::Win32::UI::{
    HiDpi::GetDpiForWindow,
    Input::{KeyboardAndMouse::*, *},
};
#[link(name = "comctl32")]
extern "system" {
    fn SetWindowSubclass(
        hwnd: HWND,
        proc: unsafe extern "system" fn(HWND, u32, usize, isize, usize, usize) -> isize,
        id: usize,
        data: usize,
    ) -> i32;
    fn DefSubclassProc(hwnd: HWND, msg: u32, w: usize, l: isize) -> isize;
}
const MOVE: usize = 0x7741;
pub const CHECK: usize = 0x7742;
pub const PROBE: usize = 0x7744;
pub const SAVE: usize = 0x7743;
pub unsafe fn attach(h: HWND) -> bool {
    SetWindowSubclass(h, window, 0x7740, 0) != 0
}
unsafe extern "system" fn window(
    h: HWND,
    msg: u32,
    w: usize,
    l: isize,
    _: usize,
    _: usize,
) -> isize {
    match msg {
        WM_DRAWITEM | WM_MEASUREITEM if menu::paint(h, msg, l) => return 1,
        WM_INPUT => access(|p| p.input.raw(h, l, &p.w)),
        WM_TIMER if w == MOVE => {
            KillTimer(h, MOVE);
            access(|p| p.input.flush(h, &p.w));
        }
        WM_TIMER if w == PROBE => access(|p| {
            let mut pt = POINT::default();
            if GetCursorPos(&mut pt) != 0
                && windows_sys::Win32::Graphics::Gdi::ScreenToClient(h, &mut pt) != 0
            {
                let scale = 96. / GetDpiForWindow(h).max(1) as f64;
                send(
                    &p.w,
                    json!({"action":"probe","x":pt.x as f64*scale,"y":pt.y as f64*scale}),
                );
            }
        }),
        WM_TIMER if w == CHECK => access(|p| p.fullscreen()),
        WM_TIMER if w == SAVE => {
            KillTimer(h, SAVE);
            access(|p| p.save())
        }
        WM_EXITSIZEMOVE => access(|p| p.save()),
        _ => (),
    }
    DefSubclassProc(h, msg, w, l)
}
#[derive(Default)]
pub struct Input {
    on: bool,
    labels: bool,
    last: Option<Instant>,
    queued: bool,
    tap: Option<Instant>,
    prev: Option<(i32, i32)>,
    keys: Vec<(i32, String)>,
}
impl Input {
    pub unsafe fn set(&mut self, h: HWND, on: bool, labels: bool, w: &WebviewWindow) {
        self.labels = labels;
        if self.on == on {
            return;
        }
        let device = |usage| RAWINPUTDEVICE {
            usUsagePage: 1,
            usUsage: usage,
            dwFlags: if on { RIDEV_INPUTSINK } else { RIDEV_REMOVE },
            hwndTarget: if on { h } else { null_mut() },
        };
        let pair = [device(2), device(6)];
        self.on = on
            && RegisterRawInputDevices(pair.as_ptr(), 2, size_of::<RAWINPUTDEVICE>() as u32) != 0;
        if !on {
            RegisterRawInputDevices(pair.as_ptr(), 2, size_of::<RAWINPUTDEVICE>() as u32);
            KillTimer(h, MOVE);
            self.queued = false;
            self.prev = None;
            send(w, json!({"action":"resetInput"}));
        }
        if self.keys.is_empty() {
            self.keys = caps()
        }
    }
    unsafe fn raw(&mut self, h: HWND, l: isize, w: &WebviewWindow) {
        if !self.on {
            return;
        }
        let size = size_of::<RAWINPUTHEADER>() as u32;
        let mut n = size;
        let mut head: RAWINPUTHEADER = zeroed();
        if GetRawInputData(
            l as _,
            RID_HEADER,
            (&mut head as *mut RAWINPUTHEADER).cast(),
            &mut n,
            size,
        ) != size
        {
            return;
        }
        if head.dwType == RIM_TYPEKEYBOARD {
            if GetForegroundWindow() == h {
                return;
            }
            // Only read the current state of visible keycaps, never resolve text.
            if self.labels {
                let held: Vec<_> = self
                    .keys
                    .iter()
                    .filter(|(k, _)| GetAsyncKeyState(*k) < 0)
                    .map(|(_, name)| name)
                    .collect();
                send(w, json!({"action":"keycaps","held":held}));
            } else if self
                .tap
                .is_none_or(|t| t.elapsed() >= Duration::from_millis(75))
            {
                self.tap = Some(Instant::now());
                send(w, json!({"action":"activity"}))
            }
        } else if head.dwType == RIM_TYPEMOUSE {
            let mut input: RAWINPUT = zeroed();
            n = size_of::<RAWINPUT>() as u32;
            if GetRawInputData(
                l as _,
                RID_INPUT,
                (&mut input as *mut RAWINPUT).cast(),
                &mut n,
                size,
            ) != size_of::<RAWINPUT>() as u32
            {
                return;
            }
            let b = input.data.mouse.Anonymous.Anonymous;
            if b.usButtonFlags != 0 {
                send(
                    w,
                    json!({"action":"mouse","flags":b.usButtonFlags,"delta":b.usButtonData as i16}),
                )
            }
            if self
                .last
                .is_none_or(|t| t.elapsed() >= Duration::from_millis(8))
            {
                self.flush(h, w)
            } else if !self.queued {
                self.queued = SetTimer(h, MOVE, 9, None) != 0
            }
        }
    }
    unsafe fn flush(&mut self, h: HWND, w: &WebviewWindow) {
        if self.queued {
            KillTimer(h, MOVE);
            self.queued = false;
        }
        if !self.on {
            return;
        }
        let mut p = POINT::default();
        if GetCursorPos(&mut p) == 0
            || windows_sys::Win32::Graphics::Gdi::ScreenToClient(h, &mut p) == 0
        {
            return;
        }
        self.last = Some(Instant::now());
        if self.prev == Some((p.x, p.y)) {
            return;
        }
        self.prev = Some((p.x, p.y));
        let scale = 96. / GetDpiForWindow(h).max(1) as f64;
        send(
            w,
            json!({"action":"move","x":p.x as f64*scale,"y":p.y as f64*scale}),
        )
    }
}
fn caps() -> Vec<(i32, String)> {
    let mut keys: Vec<_> = [
        (8, "Backspace"),
        (9, "Tab"),
        (13, "Enter"),
        (20, "CapsLock"),
        (27, "Escape"),
        (32, "Space"),
        (33, "PageUp"),
        (34, "PageDown"),
        (35, "End"),
        (36, "Home"),
        (37, "ArrowLeft"),
        (38, "ArrowUp"),
        (39, "ArrowRight"),
        (40, "ArrowDown"),
        (45, "Insert"),
        (46, "Delete"),
        (91, "MetaLeft"),
        (92, "MetaRight"),
        (106, "NumpadMultiply"),
        (107, "NumpadAdd"),
        (109, "NumpadSubtract"),
        (110, "NumpadDecimal"),
        (111, "NumpadDivide"),
        (144, "NumLock"),
        (160, "ShiftLeft"),
        (161, "ShiftRight"),
        (162, "ControlLeft"),
        (163, "ControlRight"),
        (164, "AltLeft"),
        (165, "AltRight"),
        (186, "Semicolon"),
        (187, "Equal"),
        (188, "Comma"),
        (189, "Minus"),
        (190, "Period"),
        (191, "Slash"),
        (192, "Backquote"),
        (219, "BracketLeft"),
        (220, "Backslash"),
        (221, "BracketRight"),
        (222, "Quote"),
        (226, "IntlBackslash"),
    ]
    .into_iter()
    .map(|(vk, s)| (vk, s.to_owned()))
    .collect();
    for k in b'A'..=b'Z' {
        keys.push((k as i32, format!("Key{}", k as char)))
    }
    for i in 0..10 {
        keys.push((48 + i, format!("Digit{i}")));
        keys.push((96 + i, format!("Numpad{i}")))
    }
    for i in 1..=12 {
        keys.push((111 + i, format!("F{i}")))
    }
    keys
}
