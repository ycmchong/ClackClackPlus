using System;
using System.IO;
using System.Diagnostics;
using System.Text.Json;
using System.Collections.Generic;
using Microsoft.Win32;
using Forms=System.Windows.Forms;

partial class Pet {
    const string StartupPath=@"Software\Microsoft\Windows\CurrentVersion\Run";
    const string StartupName="ClackClackPersonal";
    string simulatedStartup;

    object Startup(bool? enable=null){
        string command="\""+Environment.ProcessPath+"\"";
        string current;
        if(test){
            if(enable.HasValue) simulatedStartup=enable.Value?command:null;
            current=simulatedStartup;
        }else{
            if(enable==true){
                using var key=Registry.CurrentUser.CreateSubKey(StartupPath);
                key.SetValue(StartupName,command,RegistryValueKind.String);
            }else if(enable==false){
                using var key=Registry.CurrentUser.OpenSubKey(StartupPath,true);
                key?.DeleteValue(StartupName,false);
            }
            using var read=Registry.CurrentUser.OpenSubKey(StartupPath);
            current=read?.GetValue(StartupName) as string;
        }
        return new {enabled=string.Equals(current,command,StringComparison.OrdinalIgnoreCase),requiresApproval=false};
    }
    static string AppId(string path)=>Path.GetFullPath(path).ToLowerInvariant();
    static string ProcessPath(Process process){
        try {return process.MainModule?.FileName;}
        catch(Exception e) when(e is System.ComponentModel.Win32Exception or InvalidOperationException or NotSupportedException){return null;}
    }
    static List<object> WindowApps(){
        var items=new List<object>();
        var seen=new HashSet<string>();
        foreach(var process in Process.GetProcesses()){
            using(process){
                try{
                    if(process.Id==Environment.ProcessId || process.MainWindowHandle==IntPtr.Zero)continue;
                    string path=ProcessPath(process);
                    if(string.IsNullOrEmpty(path) || !seen.Add(AppId(path)))continue;
                    items.Add(new {id=AppId(path),appName=Path.GetFileNameWithoutExtension(path),
                        dir=Path.GetDirectoryName(path),title=Path.GetFileName(path)});
                }catch(Exception e) when(e is InvalidOperationException or System.ComponentModel.Win32Exception){}
            }
        }
        return items;
    }
    object BrowseApp(){
        var picker=new OpenFileDialog{Filter="Windows 应用 (*.exe)|*.exe",CheckFileExists=true};
        if(picker.ShowDialog(this)!=true)return null;
        string path=picker.FileName;
        return new {id=AppId(path),name=Path.GetFileNameWithoutExtension(path),dir=Path.GetDirectoryName(path)};
    }
    async System.Threading.Tasks.Task DesktopRequest(JsonElement msg){
        int id=msg.GetProperty("request").GetInt32();
        object value=null;
        string error=null;
        try{
            if(!panel)throw new InvalidOperationException("请先打开设置。");
            switch(msg.GetProperty("method").GetString()){
                case "startup":value=Startup();break;
                case "setStartup":value=Startup(msg.GetProperty("enabled").GetBoolean());break;
                case "apps":
                    value=test ? new[]{new {id=AppId(Environment.ProcessPath),appName="Test & <Cat>",title="Sample",dir=folder}}
                        : await System.Threading.Tasks.Task.Run(WindowApps);
                    break;
                case "browse":value=BrowseApp();break;
                default:throw new InvalidOperationException("未知设置项。");
            }
        }catch(Exception ex){error=ex.Message;}
        if(ready)view.CoreWebView2.PostWebMessageAsJson(JsonSerializer.Serialize(new {action="reply",request=id,value,error}));
    }
}
