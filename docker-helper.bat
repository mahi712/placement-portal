@echo off
REM ============================================
REM Docker Helper Script - Placement Portal
REM Provides easy commands to manage Docker
REM ============================================

setlocal enabledelayedexpansion

if "%1"=="" (
    echo.
    echo 🐳 Docker Helper - Placement Portal
    echo ============================================
    echo.
    echo Usage: docker-helper.bat [command]
    echo.
    echo Commands:
    echo   up              - Start container (docker-compose up -d^)
    echo   down            - Stop container (docker-compose down^)
    echo   logs            - View live logs (docker-compose logs -f^)
    echo   build           - Build Docker image
    echo   restart         - Restart container
    echo   shell           - Open shell in running container
    echo   status          - Show container status
    echo   clean           - Remove images and containers
    echo.
    echo Examples:
    echo   docker-helper.bat up
    echo   docker-helper.bat logs
    echo   docker-helper.bat down
    echo.
    goto end
)

if "%1"=="up" (
    echo Starting Placement Portal container...
    docker-compose up -d
    echo.
    echo ✅ Container started!
    echo 🌐 Open browser: http://localhost:5000
    echo.
    goto end
)

if "%1"=="down" (
    echo Stopping container...
    docker-compose down
    echo ✅ Container stopped!
    goto end
)

if "%1"=="logs" (
    echo Showing live logs... (Press Ctrl+C to stop)
    docker-compose logs -f
    goto end
)

if "%1"=="build" (
    echo Building Docker image...
    docker build -t placement-portal:latest .
    echo ✅ Build complete!
    goto end
)

if "%1"=="restart" (
    echo Restarting container...
    docker-compose restart
    echo ✅ Container restarted!
    goto end
)

if "%1"=="shell" (
    echo Opening shell in container...
    docker-compose exec app /bin/sh
    goto end
)

if "%1"=="status" (
    echo.
    echo Container Status:
    docker-compose ps
    echo.
    goto end
)

if "%1"=="clean" (
    echo Warning: This will remove containers and images!
    set /p confirm="Continue? (y/n): "
    if /i "!confirm!"=="y" (
        echo Stopping containers...
        docker-compose down
        echo Removing images...
        docker image prune -a --force
        echo ✅ Cleanup complete!
    ) else (
        echo Cancelled.
    )
    goto end
)

echo Unknown command: %1
echo Run "docker-helper.bat" for help.

:end
