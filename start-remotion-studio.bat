@echo off
if exist "C:\Users\issuser\.local\node" set PATH=C:\Users\issuser\.local\node;%PATH%
if exist "D:\GPT-SoVITS\app" set PATH=D:\GPT-SoVITS\app;%PATH%
cd /d "%~dp0"
if not exist "node_modules" (
  echo First run detected, installing dependencies...
  call npm install
)
echo Starting Unified Remotion Studio (All 95+ Compositions)...
call npm run studio
