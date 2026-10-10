@echo off
cd /d "%~dp0"
if not exist dist\index.html (
  echo Production build missing. Run npm install followed by npm run build.
  pause
  exit /b 1
)
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is needed to run the local server. Install Node.js before classroom use.
  pause
  exit /b 1
)
start "" "http://127.0.0.1:4173"
node serve.cjs
pause
