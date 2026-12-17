param([switch]$StageOnly,[switch]$Promote)
$ErrorActionPreference="Stop"
Push-Location $PSScriptRoot
try {
    $project = [xml](Get-Content -LiteralPath desktop/Pet.csproj -Raw)
    $name = $project.Project.PropertyGroup.AssemblyName + ".exe"
    $staged = Join-Path $PSScriptRoot "desktop/bin/publish/$name"
    if (!$Promote) {
        node build.cjs
        if ($LASTEXITCODE) { throw "HTML build failed" }
        dotnet publish desktop/Pet.csproj -c Release -o desktop/bin/publish --packages "$PSScriptRoot/desktop/packages/cache" --source "$PSScriptRoot/desktop/packages" --source https://api.nuget.org/v3/index.json --ignore-failed-sources
        if ($LASTEXITCODE) { throw "Publish failed" }
    }
    $build = Get-Item -LiteralPath $staged
    if (!$build.Length -or $build.VersionInfo.ProductVersion.Split('+')[0] -ne $project.Project.PropertyGroup.Version) {throw "Unexpected staged version"}
    if ($StageOnly) { $build; return }
    $dist = Join-Path $PSScriptRoot "dist"
    New-Item -ItemType Directory -Force $dist | Out-Null
    $dest = Join-Path $dist $name
    Copy-Item -LiteralPath $staged -Destination $dest -Force
    if ((Get-FileHash -LiteralPath $dest).Hash -ne (Get-FileHash -LiteralPath $staged).Hash) {throw "Copy verification failed"}
    # Only old personal builds in this project. Never touch installers or profiles.
    foreach($folder in @($dist, (Join-Path $PSScriptRoot 'desktop/bin/publish'), (Join-Path $PSScriptRoot 'desktop/bin/Release/net8.0-windows/win-x64'), (Join-Path $PSScriptRoot 'desktop/bin/Release/net8.0-windows10.0.19041.0/win-x64'))){
        if(!(Test-Path -LiteralPath $folder)) {continue}
        foreach($exe in Get-ChildItem -LiteralPath $folder -File -Filter 'ClackClack-Personal*.exe'){
            if($exe.Name -eq $name -or $exe.Name -notmatch '^ClackClack-Personal(?:-v([0-9]+(?:\.[0-9]+){0,3}))?\.exe$'){continue}
            $old = $Matches[1]
            if($old -and [version]($old -replace '^([0-9]+)$','$1.0') -ge [version]$project.Project.PropertyGroup.Version){continue}
            Remove-Item -LiteralPath $exe.FullName
        }
    }
    Get-Item -LiteralPath $dest
} finally { Pop-Location }
