@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is needed to run the local server. Install Node.js before classroom use.
  pause
  exit /b 1
)
if exist scripts\download-media.cjs (
  node scripts\download-media.cjs --check
  if errorlevel 1 (
    pause
    exit /b 1
  )
)
if exist node_modules\vite\bin\vite.js (
  echo Building the latest presentation...
  call npm.cmd run build
  if errorlevel 1 (
    echo Build failed. Please fix the errors above before starting.
    pause
    exit /b 1
  )
)
if not exist dist\index.html (
  echo Production build missing. Run npm ci followed by npm run build once while online.
  pause
  exit /b 1
)
set "OPEN_BROWSER=1"
node serve.cjs
pause
