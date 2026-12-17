using System;
using System.IO;
using System.Threading.Tasks;
using Forms=System.Windows.Forms;

partial class Pet {
    async Task<int> CheckDesktopSettings(){
        var core=view.CoreWebView2;
        async Task Click(string selector){
            await core.ExecuteScriptAsync("document.querySelector('"+selector+"').click()");
            await Task.Delay(240);
        }
        Send("settings");
        await Task.Delay(500);
        if(!panel)return 20;
        await Click("#autostart-switch");
        if(simulatedStartup==null || await core.ExecuteScriptAsync("document.querySelector('#autostart-switch').ariaChecked==='true'")!="true")return 21;
        await Click("#autostart-switch");
        if(simulatedStartup!=null)return 22;
        await core.ExecuteScriptAsync("window.__mosslingDebug.setSettings({hideInFullscreen:false,fullscreenTargets:[]})");
        await Task.Delay(150);
        await Click("[data-setting=hideInFullscreen]");
        if(await core.ExecuteScriptAsync("window.__mosslingDebug.snapshot().settings.hideInFullscreen")!="true")return 23;
        await Click("#add-fullscreen-app");
        await Click("[data-running-app]");
        if(!targets.Contains(AppId(Environment.ProcessPath)))return 24;
        await Click("[data-fullscreen-remove]");
        if(targets.Count!=0)return 25;
        await Click("[data-setting=hideInFullscreen]");
        await Click("#close-settings");
        if(panel)return 26;
        var screen=Forms.Screen.FromHandle(HandleOfPet).Bounds;
        using var sample=new Forms.Form{FormBorderStyle=Forms.FormBorderStyle.None,StartPosition=Forms.FormStartPosition.Manual,Bounds=screen};
        var hwnd=sample.Handle;
        sample.Bounds=screen;
        if(!CoversScreen(hwnd,screen))return 27;
        var other=screen;other.Offset(screen.Width,0);
        if(CoversScreen(hwnd,other))return 28;
        targets.Add("different.exe");
        if(CoversScreen(hwnd,screen))return 29;
        matchedWindow=IntPtr.Zero;
        targets.Add(AppId(Environment.ProcessPath));
        if(!CoversScreen(hwnd,screen))return 30;
        targets.Clear();
        sample.Height-=80;
        if(CoversScreen(hwnd,screen))return 31;
        ApplyFullscreen(true);
        if(IsVisible || !autoHidden)return 32;
        ApplyFullscreen(false);
        if(!IsVisible || autoHidden)return 33;
        Hide();
        ApplyFullscreen(true);ApplyFullscreen(false);
        if(IsVisible)return 34;
        ShowPet();
        return 0;
    }
}
