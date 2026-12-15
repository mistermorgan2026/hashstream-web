@echo off
title Cinema - Enable Direct VLC Protocol
echo ========================================================
echo  Registering direct vlc:// protocol for Windows...
echo ========================================================
reg add "HKCU\Software\Classes\vlc" /ve /t REG_SZ /d "URL:VLC Protocol" /f >nul
reg add "HKCU\Software\Classes\vlc" /v "URL Protocol" /t REG_SZ /d "" /f >nul
reg add "HKCU\Software\Classes\vlc\shell\open\command" /ve /t REG_SZ /d "powershell.exe -WindowStyle Hidden -NoProfile -Command \"$raw = '%%1'; $u = [System.Uri]::UnescapeDataString($raw.Trim('\"''')) -replace '^vlc:/*\s*', '' -replace '^(https?):?/*(?=[^/])', '$1://'; $v = (Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\vlc.exe' -ErrorAction SilentlyContinue).'(default)'; if (-not $v) { $v = (Get-ItemProperty 'HKCU:\Software\Microsoft\Windows\CurrentVersion\App Paths\vlc.exe' -ErrorAction SilentlyContinue).'(default)' }; if (-not $v) { $v = 'vlc.exe' }; Start-Process $v -ArgumentList ('\"' + $u + '\"')\"" /f >nul

echo.
echo Success! Direct VLC protocol is now registered!
echo You can now click "Play in VLC" on Cinema to open VLC directly.
echo ========================================================
pause
