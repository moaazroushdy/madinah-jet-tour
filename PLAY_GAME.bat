@echo off
chcp 65001 >nul
title نور المدينة - جولة الجيت المجنح
cd /d "%~dp0game"
echo Starting Madinah Jet Tour...
where python >nul 2>nul
if %errorlevel%==0 (
  start "" http://localhost:8125/
  python -m http.server 8125
) else (
  where py >nul 2>nul
  if %errorlevel%==0 (
    start "" http://localhost:8125/
    py -m http.server 8125
  ) else (
    echo Python not found - install Python or open game\index.html via a local server.
    pause
  )
)
