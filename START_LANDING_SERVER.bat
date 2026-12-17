@echo off
setlocal
title POD Text Suite - Landing Page Server

cd /d "%~dp0"

echo ==========================================
echo   POD TEXT SUITE - LANDING PAGE SERVER
echo ==========================================
echo.

where npm.cmd >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js / npm was not found in PATH.
    echo Please install Node.js LTS and try again.
    echo.
    pause
    exit /b 1
)

:: Check if a dev server is genuinely listening on 127.0.0.1:5173 or [::1]:5173
node -e "const n=require('net');let d=false;const q=c=>{if(!d){d=true;process.exit(c)}};const p=h=>{const s=n.connect(5173,h,()=>{s.destroy();q(0)});s.setTimeout(300,()=>s.destroy());s.on('error',()=>{})};p('127.0.0.1');p('::1');setTimeout(()=>q(1),450);" >nul 2>&1
if not errorlevel 1 (
    echo Server is already running at http://localhost:5173/
    echo Opening in your browser...
    start "" "http://localhost:5173/"
    timeout /t 2 /nobreak >nul
    exit /b 0
)

if not exist "node_modules" (
    echo Installing dependencies for first run...
    call npm.cmd install
    if errorlevel 1 (
        echo.
        echo [ERROR] Failed to install dependencies.
        pause
        exit /b 1
    )
)

echo Starting server at http://localhost:5173/
echo Keep this window open while previewing. Press Ctrl+C or close to stop.
echo.

call npm.cmd run dev -- --bypass-lock --host --port 5173 --open
if errorlevel 1 (
    echo.
    echo [ERROR] Server stopped unexpectedly.
    pause
    exit /b 1
)

endlocal
