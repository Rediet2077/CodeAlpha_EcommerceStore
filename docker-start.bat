@echo off
title Mercy Jewellery Store - Docker
color 0A

echo.
echo  =============================================
echo   MERCY STAINLESS JEWELLERY - Docker Deploy
echo  =============================================
echo.

REM Check if Docker daemon is running
docker ps >nul 2>&1
if %errorlevel% neq 0 (
    echo  [!] Docker Desktop is not running.
    echo  [!] Starting Docker Desktop...
    start "" "%LOCALAPPDATA%\Programs\DockerDesktop\Docker Desktop.exe"
    echo.
    echo  Waiting for Docker to start. Please wait...
    :WAITLOOP
    timeout /t 5 /nobreak >nul
    docker ps >nul 2>&1
    if %errorlevel% neq 0 goto WAITLOOP
    echo  [OK] Docker is ready!
) else (
    echo  [OK] Docker is already running.
)

echo.
echo  [1/2] Building and starting containers...
echo        (First build may take 3-5 minutes)
echo.

docker compose up --build -d

if %errorlevel% neq 0 (
    echo.
    echo  [ERROR] Build failed. Check errors above.
    pause
    exit /b 1
)

echo.
echo  =============================================
echo   SUCCESS! Mercy is running at:
echo.
echo   http://localhost
echo.
echo   Backend API: http://localhost:5000/api
echo  =============================================
echo.
echo  Useful commands:
echo    View logs:   docker compose logs -f
echo    Stop:        docker compose down
echo    Restart:     docker compose restart
echo.
pause
