using System;
using System.Runtime.InteropServices;
using System.Windows.Threading;
using NAudio.CoreAudioApi;
using NAudio.Wave;

// Analyze the default playback endpoint locally. Only envelope values leave
// the capture callback. No microphone, files, or synthetic metronome.
sealed class Music : IDisposable {
    readonly Action<object> post;
    readonly DispatcherTimer clock = new() { Interval = TimeSpan.FromMilliseconds(32) };
    MMDeviceEnumerator devices;
    MMDevice output;
    WasapiLoopbackCapture loop;
    Analyzer analyzer = new();
    string endpoint;
    long nextCheck;
    bool playing, failed;
    public string Diagnostic {get;private set;}="not opened";
    public Music(Action<object> send) {
        post=send;
        clock.Tick+=(_,_)=>Tick();
    }
    public void Set(bool enabled) {
        if(enabled==clock.IsEnabled)return;
        if(enabled){nextCheck=0;clock.Start();Tick();}
        else {clock.Stop(); Stop(); playing=false;}
    }
    void Stop(){
        var old=loop;
        loop=null;
        old?.Dispose();
        output?.Dispose();
        output=null;
        devices?.Dispose();
        devices=null;
        analyzer=new();
    }
    void Start(){
        devices??=new MMDeviceEnumerator();
        using var current=devices.GetDefaultAudioEndpoint(DataFlow.Render,Role.Multimedia);
        if(loop!=null && endpoint==current.ID && loop.CaptureState==CaptureState.Capturing)return;
        Stop();
        devices=new MMDeviceEnumerator();
        endpoint=current.ID;
        output=devices.GetDevice(endpoint);
        loop=new WasapiLoopbackCapture(output);
        var format=loop.WaveFormat;
        if(format.BitsPerSample!=32 || format.Encoding!=WaveFormatEncoding.IeeeFloat)
            throw new NotSupportedException("Playback format");
        var meter=analyzer;
        loop.DataAvailable+=(_,e)=>meter.Push(MemoryMarshal.Cast<byte,float>(
            e.Buffer.AsSpan(0,e.BytesRecorded)),format.Channels,format.SampleRate,Environment.TickCount64);
        loop.StartRecording();
        Diagnostic="opened "+format;
    }
    void Tick(){
        var now=Environment.TickCount64;
        try {
            if(now>=nextCheck){nextCheck=now+1800;Start();}
            if(output==null)return;
            var volume=output.AudioEndpointVolume;
            var frame=analyzer.Read(now,volume.Mute || volume.MasterVolumeLevelScalar<0.0001);
            if(frame.playing || playing || failed)post(new {action="audio",frame});
            playing=frame.playing;
            failed=false;
        }catch(Exception ex){
            Diagnostic=ex.Message;
            Stop();
            nextCheck=now+2000;
            if(!failed)post(new {action="audio",frame=new Frame{status="unsupported"}});
            failed=true;playing=false;
        }
    }
    public void Dispose(){clock.Stop();Stop();}

    public record Frame {
        public string status {get;init;}="idle";
        public bool playing {get;init;}
        public bool beat {get;init;}
        public double energy {get;init;}
        public double bass {get;init;}
        public double mid {get;init;}
        public double high {get;init;}
        public double vuLeft {get;init;}
        public double vuRight {get;init;}
        public double bpm {get;init;}
    }
    public sealed class Analyzer {
        double low, smooth, average, peak, tempo, strength, bass, mid, high, left, right;
        long lastSound=-1000, lastBeat=-1000;
        double sustained;
        bool onset;
        public void Push(ReadOnlySpan<float> samples,int channels,int rate,long now) {
            int count=samples.Length/channels;
            if(count==0)return;
            double l=0,r=0,b=0,m=0,h=0;
            double slow=1-Math.Exp(-2*Math.PI*170/rate),fast=1-Math.Exp(-2*Math.PI*2400/rate);
            for(int i=0;i<count;i++){
                double x=samples[i*channels],y=channels>1?samples[i*channels+1]:x;
                l+=x*x;r+=y*y;
                double v=(x+y)*.5;
                low+=slow*(v-low);smooth+=fast*(v-smooth);
                b+=low*low;m+=(smooth-low)*(smooth-low);h+=(v-smooth)*(v-smooth);
            }
            double rms=Math.Sqrt((l+r)/(2*count));
            if(!double.IsFinite(rms)||rms<.0008)return;
            lock(this){
                if(now-lastSound>340){sustained=average=peak=tempo=0;lastBeat=-1000;}
                lastSound=now;
                sustained+=Math.Min(.12,(double)count/rate);
                peak=Math.Max(.012,Math.Max(rms,peak*.96));
                double norm(double v)=>Math.Min(1,Math.Sqrt(v/count)/peak);
                strength=Math.Min(1,rms/peak);
                bass=norm(b);mid=norm(m);high=norm(h);
                left=norm(l);right=norm(r);
                double level=.6*Math.Sqrt(b/count)+.4*rms;
                long gap=now-lastBeat;
                if(level>average*1.13 && gap>=245){
                    if(gap>=300 && gap<=1000)tempo=tempo==0?60000d/gap:tempo*.75+15000d/gap;
                    onset=true;lastBeat=now;
                }
                average+=.23*(level-average);
            }
        }
        public Frame Read(long now,bool muted){
            lock(this){
                if(muted || now-lastSound>340){sustained=0;onset=false;return new();}
                if(sustained<.24)return new();
                bool hit=onset;onset=false;
                return new(){status="playing",playing=true,beat=hit,bpm=tempo,energy=strength,
                    bass=bass,mid=mid,high=high,vuLeft=left,vuRight=right};
            }
        }
    }
}
