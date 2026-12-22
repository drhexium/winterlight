# Build the signed APK with the key kept outside this repository.
# Run it in your own PowerShell window: the password can only be read by the Windows account that saved it.
param([string]$Keys = "$env:LOCALAPPDATA\Winterlight\AndroidSigning")
$ErrorActionPreference = 'Stop'
$store = Join-Path $Keys 'winterlight.p12'
$file = Join-Path $Keys 'password.dpapi'
foreach ($f in $store, $file) { if (-not (Test-Path $f)) { throw "Missing $f" } }
if (-not (Test-Path (Join-Path $PSScriptRoot '..\dist\bundle.js'))) { throw 'Run "node build.mjs" first.' }

Add-Type -AssemblyName System.Security
$text = [IO.File]::ReadAllText($file).Trim()
if ($text -match '^[0-9a-fA-F]+$') {
    $password = [Net.NetworkCredential]::new('', (ConvertTo-SecureString $text)).Password
} else {
    $bytes = [IO.File]::ReadAllBytes($file)
    if ($text -match '^[A-Za-z0-9+/=\s]+$') { $bytes = [Convert]::FromBase64String($text) }
    $password = [Text.Encoding]::UTF8.GetString([Security.Cryptography.ProtectedData]::Unprotect($bytes, $null, 'CurrentUser'))
}

if (-not $env:ANDROID_HOME) { $env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk" }
if (-not $env:JAVA_HOME) {
    $jdk = Get-ChildItem 'C:\Program Files\Microsoft\jdk-17*' -Directory -ErrorAction SilentlyContinue | Select-Object -Last 1
    if ($jdk) { $env:JAVA_HOME = $jdk.FullName }
}
$gradle = Get-ChildItem "$HOME\.gradle\dists-manual\gradle-*\bin\gradle.bat" -ErrorAction SilentlyContinue | Select-Object -Last 1 -ExpandProperty FullName
if (-not $gradle) { $gradle = 'gradle' }

$env:WINTERLIGHT_KEYSTORE = $store
$env:WINTERLIGHT_PASSWORD = $password
try {
    # No daemon: a background Gradle process would keep the password in its environment.
    & $gradle -p $PSScriptRoot --no-daemon --quiet assembleRelease
    if ($LASTEXITCODE) { throw 'The build failed.' }
} finally {
    Remove-Item Env:WINTERLIGHT_KEYSTORE, Env:WINTERLIGHT_PASSWORD
    $password = $null
}

$built = Join-Path $PSScriptRoot 'build\outputs\apk\release\Winterlight-release.apk'
$apk = Join-Path $PSScriptRoot '..\Winterlight.apk'
$tools = Get-ChildItem "$env:ANDROID_HOME\build-tools" -Directory | Sort-Object { [version]($_.Name -replace '-.*') } | Select-Object -Last 1
& "$($tools.FullName)\apksigner.bat" verify --print-certs $built | Select-String 'SHA-256'
if ($LASTEXITCODE) { throw 'The signature check failed.' }
Copy-Item $built $apk -Force
"Ready: $((Resolve-Path $apk).Path)"
