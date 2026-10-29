@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Please install Node.js 22.13 or newer first: https://nodejs.org/
  pause
  exit /b 1
)
echo Open the local URL printed below in your browser.
node --env-file-if-exists=.env server.mjs
pause
