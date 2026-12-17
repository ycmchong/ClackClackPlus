using System;
using System.IO;
using System.Runtime.InteropServices;
using System.Text.Json;
using System.Threading.Tasks;
using System.Windows;
using System.Windows.Interop;
using Forms=System.Windows.Forms;

partial class Pet {
    static string verify;
    record Placement(string Screen,double X,double Y);
    [StructLayout(LayoutKind.Sequential)]
    struct RectPx { public int Left,Top,Right,Bottom; }
    [DllImport("user32.dll")] static extern bool GetWindowRect(IntPtr hwnd,out RectPx rect);
    [DllImport("user32.dll")] static extern bool SetWindowPos(IntPtr hwnd,IntPtr after,int x,int y,int w,int h,uint flags);
    string PositionFile=>Path.Combine(folder,"placement-v5.json");
    IntPtr HandleOfPet=>new WindowInteropHelper(this).Handle;

    // Fractions of available travel keep right/bottom alignment after a resolution change.
    void SavePosition(){
        if(panel || (test && verify!="--test-save") || !GetWindowRect(HandleOfPet,out var r))return;
        var screen=Forms.Screen.FromHandle(HandleOfPet);
        var area=screen.WorkingArea;
        var data=new Placement(screen.DeviceName,
            (r.Left-area.Left)/(double)Math.Max(1,area.Width-(r.Right-r.Left)),
            (r.Top-area.Top)/(double)Math.Max(1,area.Height-(r.Bottom-r.Top)));
        try{
            File.WriteAllText(PositionFile+".tmp",JsonSerializer.Serialize(data));
            File.Move(PositionFile+".tmp",PositionFile,true);
        }catch(Exception e) when(e is IOException or UnauthorizedAccessException){}
    }
    void RestorePosition(){
        if(!File.Exists(PositionFile))return;
        try{
            var data=JsonSerializer.Deserialize<Placement>(File.ReadAllText(PositionFile));
            var screen=Array.Find(Forms.Screen.AllScreens,s=>s.DeviceName==data?.Screen);
            if(screen==null)return;
            var area=screen.WorkingArea;
            // A move between monitors can change the window's physical size.
            for(int step=0;step<2 && GetWindowRect(HandleOfPet,out var r);step++){
                int w=r.Right-r.Left,h=r.Bottom-r.Top;
                int x=area.Left+(int)Math.Round(Math.Clamp(data.X,-1,2)*Math.Max(1,area.Width-w));
                int y=area.Top+(int)Math.Round(Math.Clamp(data.Y,-1,2)*Math.Max(1,area.Height-h));
                int dx=Math.Min(w/3,area.Width/3),dy=Math.Min(h/3,area.Height/3);
                SetWindowPos(HandleOfPet,IntPtr.Zero,Math.Clamp(x,area.Left-dx,Math.Max(area.Left,area.Right-w+dx)),
                    Math.Clamp(y,area.Top-dy,Math.Max(area.Top,area.Bottom-h+dy)),0,0,0x15);
            }
        }catch(Exception e) when(e is IOException or UnauthorizedAccessException or JsonException){}
    }
    async Task CheckRestart(){
        var core=view.CoreWebView2;
        if(verify=="--test-save"){
            Left=123;Top=91;
            await core.ExecuteScriptAsync("window.__mosslingDebug.setSettings({duo:true,keyboardBreed:'devon',mouseBreed:'american',showKeyLabels:false,mouseVolume:37,privacyMode:true,clickThrough:true,workMode:'dj',paused:false,hideInFullscreen:true,fullscreenTargets:[{id:'sample.exe',name:'Sample',dir:'test'}]})");
        }
        await Task.Delay(650);
        string state=await core.ExecuteScriptAsync("(()=>{const s=window.__mosslingDebug.snapshot().settings;return [s.breed,s.showKeyLabels,s.mouseVolume,s.privacyMode,s.clickThrough,s.workMode,s.hideInFullscreen,s.fullscreenTargets[0]?.id,s.duo,s.mouseBreed]})()");
        File.WriteAllText(verify+".json",JsonSerializer.Serialize(new {Left,Top,state,pass,privacy,dj}));
        bool ok=Math.Abs(Left-123)<1.1 && Math.Abs(Top-91)<1.1 && pass && privacy && dj &&
            state=="[\"devon\",false,37,true,true,\"dj\",true,\"sample.exe\",true,\"american\"]" && targets.Contains("sample.exe");
        Application.Current.Shutdown(ok?0:11);
    }
}
