@echo off
cd /d "%~dp0"
powershell -NoProfile -Command "try { (Invoke-WebRequest 'http://127.0.0.1:8488/api/health' -UseBasicParsing -TimeoutSec 2) | Out-Null; exit 0 } catch { exit 1 }"
if errorlevel 1 start "Lich Viet" /MIN python "%~dp0server.py"
ping -n 2 127.0.0.1 >nul
start "" chrome --app=http://127.0.0.1:8488/
