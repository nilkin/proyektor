@echo off
chcp 65001 >nul
title Link TV
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo   Node.js tapilmadi. Evvelce https://nodejs.org saytindan yukle ve qur.
  echo.
  pause
  exit /b
)
node server.js %*
pause
