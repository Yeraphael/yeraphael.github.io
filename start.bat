@echo off
setlocal

cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed or not available in PATH.
  echo Please install Node.js, then run this file again.
  pause
  exit /b 1
)

if "%PORT%"=="" set "PORT=5173"

echo Starting OxyWords...
echo URL: http://127.0.0.1:%PORT%/
echo.

start "" "http://127.0.0.1:%PORT%/"
node server.mjs

echo.
echo OxyWords server stopped.
pause
