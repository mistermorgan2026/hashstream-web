Write-Host "========================================================" -ForegroundColor Cyan
Write-Host " Registering direct vlc:// protocol for Windows..." -ForegroundColor Cyan
Write-Host "========================================================" -ForegroundColor Cyan

New-Item -Path "HKCU:\Software\Classes\vlc" -Force | Out-Null
Set-ItemProperty -Path "HKCU:\Software\Classes\vlc" -Name "(default)" -Value "URL:VLC Protocol"
Set-ItemProperty -Path "HKCU:\Software\Classes\vlc" -Name "URL Protocol" -Value ""
New-Item -Path "HKCU:\Software\Classes\vlc\shell\open\command" -Force | Out-Null

$vlcCommand = 'powershell.exe -WindowStyle Hidden -NoProfile -Command "$raw = ''%1''; $u = [System.Uri]::UnescapeDataString($raw.Trim(''"'''''''''')) -replace ''^vlc:/*\s*'', '''' -replace ''^(https?):?/*(?=[^/])'', ''$1://''; $v = (Get-ItemProperty ''HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\vlc.exe'' -ErrorAction SilentlyContinue).''(default)''; if (-not $v) { $v = (Get-ItemProperty ''HKCU:\Software\Microsoft\Windows\CurrentVersion\App Paths\vlc.exe'' -ErrorAction SilentlyContinue).''(default)'' }; if (-not $v) { $v = ''vlc.exe'' }; Start-Process $v -ArgumentList (\"`\"\" + $u + \"`\"\")"'

Set-ItemProperty -Path "HKCU:\Software\Classes\vlc\shell\open\command" -Name "(default)" -Value $vlcCommand

Write-Host ""
Write-Host "Success! Direct VLC protocol is now registered!" -ForegroundColor Green
Write-Host "Cinema can now launch VLC directly with zero errors." -ForegroundColor Green
