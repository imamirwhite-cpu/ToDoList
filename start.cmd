@echo off
setlocal
cd /d "%~dp0"

set "NODE_CMD="
where node >nul 2>nul && set "NODE_CMD=node"

if not defined NODE_CMD if exist "%USERPROFILE%\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe" (
  set "NODE_CMD=%USERPROFILE%\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe"
)

if not defined NODE_CMD if exist "%ProgramFiles%\nodejs\node.exe" (
  set "NODE_CMD=%ProgramFiles%\nodejs\node.exe"
)

if not defined NODE_CMD (
  echo Node.js was not found. Install Node.js 20 or newer, then run this file again.
  pause
  exit /b 1
)

if not defined PORT set "PORT=3000"
echo Starting Pact at http://localhost:%PORT%
echo Press Ctrl+C to stop.
"%NODE_CMD%" server.js

if errorlevel 1 pause
