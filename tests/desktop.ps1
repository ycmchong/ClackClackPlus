$ErrorActionPreference="Stop"
$root=Split-Path $PSScriptRoot -Parent
$out=New-Item -ItemType Directory -Force "$root/artifacts/v7tests"
$exe=Get-Item "$root/native/target/release/clack-pet.exe"
foreach ($mode in '--test-save','--test-restore','--test') {
    $p=Start-Process -FilePath $exe.FullName -ArgumentList $mode -WorkingDirectory $out.FullName -PassThru -WindowStyle Hidden
    if(!$p.WaitForExit(40000) -or $p.ExitCode){throw "$mode failed ($($p.ExitCode)). See $out"}
    $report=Get-Content -Raw "$out/$mode.json" | ConvertFrom-Json
    if(!$report.ok -or !$report.tray -or $report.panel){throw "Incomplete $mode"}
    if($mode -ne '--test'){
        if(!$report.audio -or !$report.native.pass -or !$report.native.privacy -or !$report.native.duo -or !$report.native.fullscreen){throw "Settings mismatch"}
        if($mode -eq '--test-save'){$position=$report.position}
        elseif([Math]::Abs($position[0]-$report.position[0]) -gt 1 -or [Math]::Abs($position[1]-$report.position[1]) -gt 1){throw "Placement mismatch"}
    }
    "$mode passed"
}
