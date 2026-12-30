@echo off
cd /d "%~dp0"
set "HOST=0.0.0.0"
set "PORT=8765"
echo Starting Lexora for local network access...
python server.py
pause
