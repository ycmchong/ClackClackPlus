using System;
using System.IO;
using System.Reflection;
using System.Windows;
using System.Windows.Media;
using System.Windows.Media.Imaging;
using System.Windows.Threading;
using System.Runtime.InteropServices;
using System.Text.Json;
using System.Threading.Tasks;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.Wpf;
using Forms = System.Windows.Forms;

partial class Pet : Window {
    const string Home = "https://pet.invalid/";
    readonly WebView2CompositionControl view = new();
    readonly System.Drawing.Icon petIcon;
    readonly Forms.NotifyIcon tray = new();
    readonly Forms.ContextMenuStrip menu = new();
    PetInput input;
    Music music;
    bool dj;
    readonly bool test;
    bool ready, panel;
    Point saved;
    readonly string folder;


    [DllImport("imm32.dll")] static extern bool ImmDisableIME(uint threadId);
    [STAThread]
    static int Main(string[] args) {
        verify=Array.Find(args,a=>a is "--test-save" or "--test-restore");
        bool check = verify!=null || Array.IndexOf(args,"--test")>=0;
        using var mutex = new System.Threading.Mutex(true, "Local\\ClackClackPersonal13"+(check?"Test":""),out var first);
        if(!first) return 0;
        ImmDisableIME(0);
        var app=new Application();
        app.DispatcherUnhandledException += (_,e)=>{
            if(check) File.WriteAllText("test-error.txt",e.Exception.ToString());
            else MessageBox.Show(e.Exception.Message,"猫咪桌宠启动失败");
            e.Handled=true; app.Shutdown(1);
        };
        var pet=new Pet(check);
        int result=app.Run(pet);
        if(pet.restart && !check){
            mutex.ReleaseMutex();
            mutex.Dispose();
            System.Diagnostics.Process.Start(new System.Diagnostics.ProcessStartInfo(Environment.ProcessPath){UseShellExecute=true});
        }
        return result;
    }
    Pet(bool check) {
        test=check;
        folder=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
            verify!=null?"ClackClackPersonalTestV5":test?"ClackClackPersonalTest":"ClackClackPersonal");
        Directory.CreateDirectory(folder);
        Title="Clack Clack · 个人版";
        using var iconStream=Assembly.GetExecutingAssembly().GetManifestResourceStream("pet.ico");
        petIcon=new System.Drawing.Icon(iconStream,Forms.SystemInformation.SmallIconSize);
        Icon=System.Windows.Interop.Imaging.CreateBitmapSourceFromHIcon(petIcon.Handle,Int32Rect.Empty,BitmapSizeOptions.FromEmptyOptions());
        WindowStyle=WindowStyle.None;
        ResizeMode=ResizeMode.NoResize;
        AllowsTransparency=true; Background=Brushes.Transparent;
        Topmost=!test; ShowInTaskbar=false; ShowActivated=false;
        Width=564; Height=480;
        ResetPosition();
        if(test) { Left=15; Top=15; Opacity=0.01; }
        System.Windows.Input.InputMethod.SetIsInputMethodEnabled(view,false);
        Content=view;
        Loaded+=async (_,_)=>{if(!test || verify=="--test-restore")RestorePosition();await Start();};
        fullscreenClock.Tick+=(_,_)=>CheckFullscreen();
        IsVisibleChanged+=(_,_)=>{
            if(!ready)return;
            try {
                view.CoreWebView2.MemoryUsageTargetLevel=IsVisible
                    ? CoreWebView2MemoryUsageTargetLevel.Normal : CoreWebView2MemoryUsageTargetLevel.Low;
            } catch(NotImplementedException) { /* Older WebView2 runtime */ }
              catch(COMException) { /* Memory target is optional. */ }
            Send(IsVisible && !panel?"resume":"suspend");
            UpdateActivity();
        };
        Closing+=(_,_)=>{ready=false;fullscreenClock.Stop();if(IsVisible)SavePosition();music?.Dispose();input?.Dispose();tray.Visible=false;tray.Dispose();petIcon.Dispose();menu.Dispose();if(view.CoreWebView2!=null)view.CoreWebView2.WebMessageReceived-=Message;view.Dispose();};
    }
    void ResetPosition() {
        var area=SystemParameters.WorkArea;
        saved=new Point(Math.Max(area.Left,area.Right-564),Math.Max(area.Top,area.Bottom-480));
        if(!panel){Left=saved.X;Top=saved.Y;}
    }
    static string Resource(string name) {
        using var reader=new StreamReader(Assembly.GetExecutingAssembly().GetManifestResourceStream(name));
        return reader.ReadToEnd();
    }
    async Task Start() {
        var env=await CoreWebView2Environment.CreateAsync(null,folder);
        view.DefaultBackgroundColor=System.Drawing.Color.Transparent;
        await view.EnsureCoreWebView2Async(env);
        var core=view.CoreWebView2;
        core.Settings.AreDefaultContextMenusEnabled=false;
        core.Settings.AreDevToolsEnabled=false;
        core.Settings.IsZoomControlEnabled=false;
        core.Settings.AreBrowserAcceleratorKeysEnabled=false;
        core.NewWindowRequested+=(_,e)=>e.Handled=true;
        core.NavigationStarting+=(_,e)=>e.Cancel=e.Uri!=Home;
        core.AddWebResourceRequestedFilter("*",CoreWebView2WebResourceContext.All);
        byte[] PageBytes()=>System.Text.Encoding.UTF8.GetBytes(Resource("pet.html").Replace("</html>","<script type='module'>"+Resource("desktop.js")+"</script></html>"));
        core.WebResourceRequested+=(_,e)=>{
            if(e.Request.Uri==Home)
                e.Response=env.CreateWebResourceResponse(new MemoryStream(PageBytes()),200,"OK","Content-Type: text/html; charset=utf-8\r\nCache-Control: no-store");
            else if(!e.Request.Uri.StartsWith("blob:") && !e.Request.Uri.StartsWith("data:"))
                e.Response=env.CreateWebResourceResponse(null,403,"Forbidden","");
        };
        core.WebMessageReceived+=Message;
        core.Navigate(Home);
        await Task.Delay(15000);
        if(!ready) { if(test) File.WriteAllText("test-error.txt",await core.ExecuteScriptAsync("document.body.innerText.slice(0,500)")); else MessageBox.Show("WebView2 未完成页面加载。"); Application.Current.Shutdown(1); }
    }
    void Send(string action,string id=null) => view.CoreWebView2.PostWebMessageAsJson(JsonSerializer.Serialize(new {action,id}));
    async void Message(object sender, CoreWebView2WebMessageReceivedEventArgs e) {
        if(e.Source!=Home)return;
        using var doc=JsonDocument.Parse(e.WebMessageAsJson);
        var msg=doc.RootElement;
        switch(msg.GetProperty("action").GetString()) {
            case "ready":
                if(ready)return;
                ready=true;
                var cats=MakeMenu(msg.GetProperty("breeds"));
                tray.Text=Title;tray.Icon=petIcon;
                tray.ContextMenuStrip=menu;tray.DoubleClick+=(_,_)=>{ShowPet();Send("settings");};tray.Visible=true;

                music=new Music(data=>view.CoreWebView2.PostWebMessageAsJson(JsonSerializer.Serialize(data)));
                music.Set(dj && IsVisible && !panel);
                if(verify!=null){await CheckRestart();return;}
                input=new PetInput(new System.Windows.Interop.WindowInteropHelper(this).Handle,
                    data=>view.CoreWebView2.PostWebMessageAsJson(JsonSerializer.Serialize(data)),
                    ()=>!test && IsVisible && !paused && !dj && !panel && !menu.Visible,
                    ()=>labels && !privacy);
                if(test){
                    Send("prepareTest");
                    await Task.Delay(150);
                    cats.DropDownItems[12].PerformClick();
                    await Task.Delay(250);
                    cats.DropDownItems[11].PerformClick();
                    await Task.Delay(1100);
                    input.Mouse(1,0);
                    await Task.Delay(95);
                    input.Mouse(2,0);
                    input.Mouse(4,0);
                    input.Mouse(8,0);
                    await Task.Delay(50);
                    view.CoreWebView2.PostWebMessageAsJson(JsonSerializer.Serialize(new {action="keycaps",held=new[]{"ControlLeft"}}));
                    view.CoreWebView2.PostWebMessageAsJson(JsonSerializer.Serialize(new {action="keycaps",held=Array.Empty<string>()}));
                    await Task.Delay(200);
                    Send("test");
                    await Task.Delay(18000);
                    Application.Current.Shutdown(2);
                    return;
                }
                
                break;
            case "desktopRequest":await DesktopRequest(msg);break;
            case "state":ReceiveState(msg);break;
            case "audioMode":
                dj=msg.GetProperty("enabled").GetBoolean();
                UpdateActivity();
                break;
            case "drag":
                if(!panel && !test && System.Windows.Input.Mouse.LeftButton==System.Windows.Input.MouseButtonState.Pressed) {DragMove();SavePosition();}
                break;
            case "menu":menu.Show(Forms.Cursor.Position);break;
            case "panel":
                panel=msg.GetProperty("open").GetBoolean();
                UpdateActivity();
                ApplyPass();
                if(panel){
                    saved=new Point(Left,Top);
                    var area=SystemParameters.WorkArea;
                    Width=Math.Min(area.Width,800);Height=Math.Min(area.Height,640);
                    Left=area.Left+(area.Width-Width)/2;Top=area.Top+(area.Height-Height)/2;Activate();
                }else{Width=564;Height=480;Left=saved.X;Top=saved.Y;SavePosition();}
                break;
            case "result" when test:
                File.WriteAllText("test.json",msg.GetRawText());
                var bmp=new RenderTargetBitmap(564,480,96,96,PixelFormats.Pbgra32);
                bmp.Render(view);
                var encoder=new PngBitmapEncoder();
                encoder.Frames.Add(BitmapFrame.Create(bmp));
                using(var stream=File.Create("test.png")) encoder.Save(stream);
                int result=msg.GetProperty("both").GetBoolean() && msg.GetProperty("mouse").GetBoolean() && msg.GetProperty("tap").GetBoolean() && msg.GetProperty("count").GetInt32()>=13 && msg.GetProperty("id").GetString()=="devon"?0:3; await Task.Delay(200);
                foreach(var check in new (int index, Func<bool> read)[]{
                    (7,()=>paused),(8,()=>privacy),(9,()=>pass)
                }){
                    menu.Items[check.index].PerformClick();
                    await Task.Delay(160);
                    if(!check.read())result=6;
                    if(check.index==8){
                        Send("activity");input.Mouse(1,0);input.Mouse(2,0);
                        await Task.Delay(220);
                        string masked=await view.CoreWebView2.ExecuteScriptAsync("(()=>{const s=window.__mosslingDebug.snapshot();return s.pose.bubbles.length===2 && s.pose.bubbles.every(b=>b.code===\u0027Masked\u0027 && b.mask.length===2) && !s.input.keys.length && !s.input.buttons.length && !s.input.pulses.length})()");
                        if(masked!="true")result=12;
                        using var image=File.Create("test-private.png");
                        await view.CoreWebView2.CapturePreviewAsync(CoreWebView2CapturePreviewImageFormat.Png,image);
                    }
                    menu.Items[check.index].PerformClick();
                    await Task.Delay(160);
                    if(check.read())result=7;
                }
                menu.Items[0].PerformClick();
                if(IsVisible)result=8;
                menu.Items[0].PerformClick();
                if(!IsVisible)result=9;
                modeItem.PerformClick();
                await Task.Delay(850);
                if(modeItem.Text!="牛马模式")result=10;
                menu.Size=menu.GetPreferredSize(System.Drawing.Size.Empty);
                menu.PerformLayout();
                using(var preview=new System.Drawing.Bitmap(menu.Width,menu.Height)){
                    menu.DrawToBitmap(preview,menu.ClientRectangle);
                    preview.Save("test-menu.png", System.Drawing.Imaging.ImageFormat.Png);
                }

                File.WriteAllText("audio-test.txt", music.Diagnostic);
                if(!dj || !MusicTest.Check())result=4;
                Send("dj");
                await Task.Delay(700);
                if(dj)result=5;
                if(result==0)result=await CheckDesktopSettings();
                if(result==0)result=await CheckPair();
                Application.Current.Shutdown(result);
                break;
        }
    }
}
