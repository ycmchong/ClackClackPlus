using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.Runtime.InteropServices;
using System.Text;
using System.Text.Json;
using System.Windows.Threading;
using Forms=System.Windows.Forms;

partial class Pet {
    [DllImport("user32.dll")] static extern IntPtr GetForegroundWindow();
    [DllImport("user32.dll")] static extern bool IsIconic(IntPtr hwnd);
    [DllImport("user32.dll")] static extern bool GetClientRect(IntPtr hwnd,out RectPx rect);
    [DllImport("user32.dll")] static extern bool ClientToScreen(IntPtr hwnd,ref Point pt);
    [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr hwnd,out uint pid);
    [DllImport("user32.dll",CharSet=CharSet.Unicode)] static extern int GetClassName(IntPtr hwnd,StringBuilder name,int length);

    readonly DispatcherTimer fullscreenClock=new(){Interval=TimeSpan.FromMilliseconds(400)};
    readonly HashSet<string> targets=new(StringComparer.OrdinalIgnoreCase);
    bool autoHidden,overrideShow;
    uint matchedPid;
    IntPtr matchedWindow;
    bool matches;
    void ConfigureFullscreen(JsonElement state){
        targets.Clear();
        foreach(var target in state.GetProperty("targets").EnumerateArray()){
            if(target.ValueKind==JsonValueKind.String && !string.IsNullOrEmpty(target.GetString()))targets.Add(target.GetString());
        }
        matchedWindow=IntPtr.Zero;
        fullscreenClock.IsEnabled=!test && state.GetProperty("fullscreen").GetBoolean();
        if(!fullscreenClock.IsEnabled)ApplyFullscreen(false);
    }
    bool CoversScreen(IntPtr hwnd,Rectangle bounds){
        if(hwnd==IntPtr.Zero || hwnd==HandleOfPet || IsIconic(hwnd))return false;
        if(!GetClientRect(hwnd,out var rect))return false;
        int w=rect.Right-rect.Left,h=rect.Bottom-rect.Top;
        if(w<bounds.Width-1 || h<bounds.Height-1)return false;
        Point origin=new();
        if(!ClientToScreen(hwnd,ref origin) || origin.X>bounds.Left+1 || origin.Y>bounds.Top+1 ||
            origin.X+w<bounds.Right-1 || origin.Y+h<bounds.Bottom-1)return false;
        var name=new StringBuilder(128);
        GetClassName(hwnd,name,name.Capacity);
        if(name.ToString() is "Progman" or "WorkerW" or "Shell_TrayWnd" or "Shell_SecondaryTrayWnd")return false;
        // A normally framed, maximized window is not a full-screen presentation.
        if((WindowStyleOf(hwnd,-16).ToInt64() & 0x00C00000L)==0x00C00000L &&
            (origin.X!=bounds.Left || origin.Y!=bounds.Top || w!=bounds.Width || h!=bounds.Height))return false;
        if(targets.Count==0)return true;
        GetWindowThreadProcessId(hwnd,out uint pid);
        if(pid==0)return false;
        if(matchedWindow==hwnd && matchedPid==pid)return matches;
        matchedWindow=hwnd;matchedPid=pid;matches=false;
        try{
            using var process=Process.GetProcessById((int)pid);
            var path=ProcessPath(process);
            matches=path!=null && targets.Contains(AppId(path));
        }catch(ArgumentException){}
        return matches;
    }
    void CheckFullscreen(){
        if(!ready || panel || menu.Visible || (!IsVisible && !autoHidden))return;
        var foreground=GetForegroundWindow();
        if(foreground==IntPtr.Zero)return;
        ApplyFullscreen(CoversScreen(foreground,Forms.Screen.FromHandle(HandleOfPet).Bounds));
    }
    void ApplyFullscreen(bool covered){
        if(!covered){
            overrideShow=false;
            if(autoHidden){autoHidden=false;Show();}
        }else if(!overrideShow && IsVisible && !panel){
            autoHidden=true;
            Send("resetInput");
            Hide();
        }
    }
    void ShowPet(){
        if(autoHidden)overrideShow=true;
        autoHidden=false;
        if(!IsVisible)Show();
    }
    void UpdateActivity(){
        if(!ready)return;
        bool active=IsVisible && !panel;
        music?.Set(active && dj);
        input?.Enable(active && !paused && !dj);
    }
}
