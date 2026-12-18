# Optional one-time V6 export on a development machine. Only pet preferences
# from the V6 local origin are exported. The V7 executable does not use .NET.
$ErrorActionPreference='Stop'
$root=Join-Path ([Environment]::GetFolderPath('LocalApplicationData')) 'ClackClackPersonal'
if(!(Test-Path "$root/EBWebView/Default/Local Storage")){return}
$pkg=Join-Path $PSScriptRoot '../desktop/packages/cache/microsoft.web.webview2/1.0.3537.50'
$env:PATH=(Resolve-Path "$pkg/runtimes/win-x64/native").Path+';'+$env:PATH
Add-Type -AssemblyName System.Windows.Forms
Add-Type -Path "$pkg/lib/net462/Microsoft.Web.WebView2.Core.dll"
Add-Type -Path "$pkg/lib/net462/Microsoft.Web.WebView2.WinForms.dll"
$hostForm=New-Object System.Windows.Forms.Form
$hostForm.ShowInTaskbar=$false
$hostForm.Opacity=0
$view=New-Object Microsoft.Web.WebView2.WinForms.WebView2
$hostForm.Controls.Add($view)
$hostForm.Show()
function Wait-WebViewTask($task) {
 $timeout=[datetime]::UtcNow.AddSeconds(20)
 while(!$task.IsCompleted){
  [System.Windows.Forms.Application]::DoEvents()
  if([datetime]::UtcNow -gt $timeout){throw 'WebView2 timed out'}
  Start-Sleep -Milliseconds 15
 }
 $task.GetAwaiter().GetResult()
}
try{
 $environment=Wait-WebViewTask ([Microsoft.Web.WebView2.Core.CoreWebView2Environment]::CreateAsync($null,$root,$null))
 Wait-WebViewTask ($view.EnsureCoreWebView2Async($environment)) | Out-Null
 $core=$view.CoreWebView2
 $core.AddWebResourceRequestedFilter('*',[Microsoft.Web.WebView2.Core.CoreWebView2WebResourceContext]::All)
 $core.add_WebResourceRequested({
  param($sender,$e)
  $stream=New-Object IO.MemoryStream(,[Text.Encoding]::UTF8.GetBytes('<!doctype html><title>Preferences</title>'))
  $e.Response=$environment.CreateWebResourceResponse($stream,200,'OK',"Content-Type: text/html")
 })
 $script:loaded=$false
 $core.add_NavigationCompleted({param($sender,$e) $script:loaded=$e.IsSuccess})
 $core.Navigate('https://pet.invalid/')
 $timeout=[datetime]::UtcNow.AddSeconds(10)
 while(!$script:loaded){
  [System.Windows.Forms.Application]::DoEvents()
  if([datetime]::UtcNow -gt $timeout){throw 'No local page'}
  Start-Sleep -Milliseconds 15
 }
 $json=Wait-WebViewTask ($core.ExecuteScriptAsync("Object.fromEntries(Object.entries(localStorage).filter(([k])=>k.startsWith('clack-clack.preview.')))"))
 $count=@(($json|ConvertFrom-Json).PSObject.Properties).Count
 if($count -gt 0){[IO.File]::WriteAllText("$root/v6-preferences.json",$json)}
 "Exported $count preferences"
}finally{$view.Dispose();$hostForm.Dispose()}
