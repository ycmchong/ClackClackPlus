using System;
using System.Runtime.InteropServices;
using System.Windows.Interop;
using System.Windows.Media;
using System.Windows;
using Forms=System.Windows.Forms;

// Mouse buttons and wheel are delivered immediately. Collapse movement bursts
// to one position per composition tick. Keyboard packets are header-only.
sealed class PetInput : IDisposable {
    [StructLayout(LayoutKind.Sequential)]
    struct Device { public ushort page, usage; public uint flags; public IntPtr window; }
    [StructLayout(LayoutKind.Sequential)]
    struct Header { public uint type,size; public IntPtr device,param; }
    [StructLayout(LayoutKind.Explicit, Size=48)]
    struct MousePacket {
        [FieldOffset(28)] public ushort flags;
        [FieldOffset(30)] public short delta;
    }
    [DllImport("user32.dll",SetLastError=true)]
    static extern bool RegisterRawInputDevices(Device[] devices,uint count,uint size);
    [DllImport("user32.dll",EntryPoint="GetRawInputData")]
    static extern uint ReadHeader(IntPtr packet,uint mode,out Header header,ref uint size,uint headerSize);
    [DllImport("user32.dll",EntryPoint="GetRawInputData")]
    static extern uint ReadMouse(IntPtr packet,uint mode,out MousePacket mouse,ref uint size,uint headerSize);
    readonly HwndSource source;
    readonly Action<object> post;
    readonly Func<bool> active, showCaps;
    // Only the current state of keys drawn on the visible keyboard is needed.
    // No text conversion, clipboard access, file output or key history.
    [DllImport("user32.dll")] static extern short GetAsyncKeyState(int key);
    static readonly System.Collections.Generic.Dictionary<int,string> Caps=BuildCaps();
    static System.Collections.Generic.Dictionary<int,string> BuildCaps(){
        var caps=new System.Collections.Generic.Dictionary<int,string>{
            [8]="Backspace",[9]="Tab",[13]="Enter",[20]="CapsLock",[27]="Escape",[32]="Space",
            [33]="PageUp",[34]="PageDown",[35]="End",[36]="Home",[37]="ArrowLeft",[38]="ArrowUp",
            [39]="ArrowRight",[40]="ArrowDown",[45]="Insert",[46]="Delete",[91]="MetaLeft",[92]="MetaRight",
            [106]="NumpadMultiply",[107]="NumpadAdd",[109]="NumpadSubtract",[110]="NumpadDecimal",[111]="NumpadDivide",
            [144]="NumLock",[160]="ShiftLeft",[161]="ShiftRight",[162]="ControlLeft",[163]="ControlRight",
            [164]="AltLeft",[165]="AltRight",[186]="Semicolon",[187]="Equal",[188]="Comma",[189]="Minus",
            [190]="Period",[191]="Slash",[192]="Backquote",[219]="BracketLeft",[220]="Backslash",
            [221]="BracketRight",[222]="Quote",[226]="IntlBackslash"
        };
        for(int i=0;i<26;i++)caps[65+i]="Key"+(char)(65+i);
        for(int i=0;i<10;i++){caps[48+i]="Digit"+i;caps[96+i]="Numpad"+i;}
        for(int i=1;i<=12;i++)caps[111+i]="F"+i;
        return caps;
    }
    void RefreshCaps(){
        var held=new System.Collections.Generic.List<string>();
        foreach(var pair in Caps)if(GetAsyncKeyState(pair.Key)<0)held.Add(pair.Value);
        post(new {action="keycaps",held});
    }
    bool moving, registered;
    Point? previous;
    long lastMove;
    long lastTap;
    public PetInput(IntPtr window, Action<object> post, Func<bool> active, Func<bool> showCaps) {
        this.showCaps=showCaps;
        this.post=post;
        this.active=active;
        source=HwndSource.FromHwnd(window);
        source.AddHook(OnMessage);
        Enable(true);
    }
    public void Enable(bool enabled) {
        if(registered==enabled)return;
        previous=null;
        if(moving){CompositionTarget.Rendering-=Flush;moving=false;}
        Device For(ushort usage)=>new Device{page=1,usage=usage,flags=enabled?0x100u:1u,
            window=enabled?source.Handle:IntPtr.Zero};
        if(!RegisterRawInputDevices(new[]{For(2),For(6)},2,(uint)Marshal.SizeOf<Device>()))
            throw new System.ComponentModel.Win32Exception();
        registered=enabled;
        if(!enabled)post(new {action="resetInput"});
    }
    IntPtr OnMessage(IntPtr hwnd,int message,IntPtr w,IntPtr packet,ref bool handled) {
        if(message!=0xff || !active())return IntPtr.Zero;
        const uint headerSize=24; // x64 RAWINPUTHEADER
        uint size=headerSize;
        if(ReadHeader(packet,0x10000005,out var header,ref size,headerSize)!=headerSize)return IntPtr.Zero;
        if(header.type==1){
            if(source.RootVisual is Window { IsActive:true })return IntPtr.Zero;
            if(showCaps()){RefreshCaps();return IntPtr.Zero;}
            long now=Environment.TickCount64;
            if(now-lastTap>=75){lastTap=now;post(new {action="activity"});}
        }else if(header.type==0){
            size=48;
            if(ReadMouse(packet,0x10000003,out var mouse,ref size,headerSize)==48)
                Mouse(mouse.flags,mouse.delta);
        }
        return IntPtr.Zero;
    }
    public void Mouse(ushort flags,short delta) {
        if(flags!=0)post(new {action="mouse",flags,delta});
        if(moving)return;
        // Send the first movement immediately. Coalesce high-rate mouse bursts.
        if(Environment.TickCount64-lastMove>=9) Flush(null,EventArgs.Empty);
        else {moving=true;CompositionTarget.Rendering+=Flush;}
    }
    void Flush(object sender,EventArgs args) {
        CompositionTarget.Rendering-=Flush;
        moving=false;
        if(!active())return;
        var pos=Forms.Cursor.Position;
        lastMove=Environment.TickCount64;
        // Convert physical screen pixels to DIPs relative to this pet, even
        // outside the window. Negative coordinates mean above or left.
        var p=source.RootVisual.PointFromScreen(new Point(pos.X,pos.Y));
        if(previous==p)return;
        previous=p;
        post(new {action="move",x=p.X,y=p.Y});
    }
    public void Dispose(){
        CompositionTarget.Rendering-=Flush;
        source.RemoveHook(OnMessage);
    }
}
