# Run after publish.ps1 -StageOnly. Exercise the real promotion script on
# disposable local copies, with registry access replaced by an in-memory value.
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$dir = Join-Path $root ("artifacts/startup-" + [guid]::NewGuid().ToString("N"))
$version=(Get-Content "$root/native/tauri.conf.json" -Raw|ConvertFrom-Json).version
$exe="ClackClack-Personal-v$version.exe"
$mock = @{writes=0;entry=$null}
function Get-ItemProperty { param($LiteralPath,$ErrorAction)
    [pscustomobject]@{ClackClackPersonal=$mock.entry}
}
function Get-ItemPropertyValue { param($LiteralPath,$Name)
    $mock.entry
}
function Set-ItemProperty { param($LiteralPath,$Name,$Value)
    if ($Name -ne 'ClackClackPersonal' -or $LiteralPath -ne 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run') {throw 'Wrong startup key'}
    $mock.entry=$Value
    $mock.writes++
}
New-Item -ItemType Directory -Force "$dir/native/target/release","$dir/dist" | Out-Null
try {
    Copy-Item "$root/native/target/release/clack-pet.exe" "$dir/native/target/release"
    Copy-Item "$root/native/tauri.conf.json" "$dir/native"
    Copy-Item "$root/publish.ps1" $dir
    $dir = (Resolve-Path -LiteralPath $dir).Path
    $old = Join-Path $dir 'dist/ClackClack-Personal-v7.0.0.exe'
    $dest = Join-Path $dir "dist/$exe"
    foreach($initial in @($null,'"C:\Other\ClackClack-Personal-v7.0.0.exe"',('"' + $old + '"'),$old)){
        $mock.entry=$initial
        $mock.writes=0
        Set-Content -LiteralPath $old -Value 'test fixture'
        & "$dir/publish.ps1" -Promote | Out-Null
        if(Test-Path -LiteralPath $old){throw 'Old build still present'}
        if($initial -eq $old -or $initial -eq ('"' + $old + '"')){
            if($mock.writes -ne 1 -or $mock.entry -ne ('"' + $dest + '"')){throw "Migration failed ($initial -> $($mock.entry), $($mock.writes) writes, expected $dest)"}
        }elseif($mock.writes -ne 0 -or $mock.entry -ne $initial){throw 'Unexpected startup change'}
    }
    'Startup migration and opt-out tests passed'
} finally {
    $resolved=(Resolve-Path -LiteralPath $dir).Path
    if((Split-Path $resolved -Parent) -eq (Join-Path $root 'artifacts') -and (Split-Path $resolved -Leaf) -match '^startup-[a-f0-9]{32}$'){
        Remove-Item -LiteralPath $resolved -Recurse -Force
    }
}
