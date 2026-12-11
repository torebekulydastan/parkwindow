@echo off
rem Runs ParkWindow from a local web server so the OpenStreetMap map loads.
rem Close this window to stop the server.
cd /d "%~dp0"
start "" http://localhost:8000/
python -m http.server 8000 --bind 127.0.0.1
