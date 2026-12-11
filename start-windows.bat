@echo off
REM Double-click to preview the store locally on Windows.
REM 双击运行：自动安装 Node.js（如缺少）、安装依赖、启动网站并打开浏览器。
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo [1/3] Node.js not found. Installing Node.js LTS with winget...
  winget install -e --id OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements
  if errorlevel 1 (
    echo.
    echo Could not install Node.js automatically.
    echo Please install the LTS version from https://nodejs.org , then double-click this file again.
    start https://nodejs.org
    pause
    exit /b 1
  )
  echo.
  echo Node.js installed. Please CLOSE this window and double-click start-windows.bat again.
  pause
  exit /b 0
)

if not exist node_modules (
  echo [2/3] Installing dependencies, this takes 1-3 minutes...
  call npm install
  if errorlevel 1 (
    echo Retrying with the China mirror registry.npmmirror.com ...
    call npm install --registry=https://registry.npmmirror.com
    if errorlevel 1 (
      echo Dependency install failed. Copy the error above and send it to Claude.
      pause
      exit /b 1
    )
  )
)

echo [3/3] Starting the store at http://localhost:3000  (close this window to stop)
start "" cmd /c "timeout /t 6 >nul & start http://localhost:3000"
call npm run dev
pause
