$ErrorActionPreference='Stop'
Push-Location (Split-Path -Parent $PSScriptRoot)
try {
    npm run build
    if($LASTEXITCODE){throw 'Web build failed'}
    # Pack a copy: cloud sync can hold a fresh bundle open at any moment.
    $stage=Join-Path ([IO.Path]::GetTempPath()) ('winterlight-'+[guid]::NewGuid())
    New-Item -ItemType Directory $stage | Out-Null
    foreach($item in 'index.html','wallpaper.html','dist','carols','LivelyProperties.json','LivelyInfo.json','project.json','thumb.png'){
        foreach($try in 1..60){ try{ Copy-Item $item $stage -Recurse -Force; break }catch{ if($try -eq 60){throw}; Start-Sleep -Milliseconds 500 } }
    }
    Compress-Archive -Path (Join-Path $stage '*') -DestinationPath Winterlight.zip -Force
    Remove-Item $stage -Recurse -Force
    $compiler=Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
    & $compiler /nologo /target:winexe /win32icon:installer\Winterlight.ico /platform:x64 /codepage:65001 /optimize+ /out:Winterlight-Setup.exe /resource:Winterlight.zip,Winterlight.zip /resource:thumb.png,thumb.png /resource:installer\fonts\alegreya_medium.ttf,alegreya_medium.ttf /resource:installer\fonts\alegreya_extrabold.ttf,alegreya_extrabold.ttf /resource:installer\fonts\berkshire_swash.ttf,berkshire_swash.ttf /r:System.Windows.Forms.dll /r:System.Drawing.dll /r:System.Web.Extensions.dll /r:System.IO.Compression.dll /r:System.IO.Compression.FileSystem.dll /r:Microsoft.CSharp.dll installer\Setup.cs installer\Windows.cs installer\Theme.cs
    if($LASTEXITCODE){throw 'Setup build failed'}
    Get-FileHash Winterlight-Setup.exe
} finally {
    Pop-Location
}
