# ============================================
# Docker Helper Script - Placement Portal
# PowerShell version for easier Docker management
# ============================================

param(
    [Parameter(Position=0)]
    [string]$Command
)

function Show-Help {
    Write-Host ""
    Write-Host "🐳 Docker Helper - Placement Portal" -ForegroundColor Cyan
    Write-Host "============================================" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Usage: .\docker-helper.ps1 [command]" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Commands:" -ForegroundColor Green
    Write-Host "  up              - Start container (docker-compose up -d)"
    Write-Host "  down            - Stop container (docker-compose down)"
    Write-Host "  logs            - View live logs (docker-compose logs -f)"
    Write-Host "  build           - Build Docker image"
    Write-Host "  rebuild         - Rebuild Docker image (no cache)"
    Write-Host "  restart         - Restart container"
    Write-Host "  shell           - Open shell in running container"
    Write-Host "  status          - Show container status"
    Write-Host "  stats           - Show container resource usage"
    Write-Host "  clean           - Remove images and containers"
    Write-Host "  test            - Test if app is running"
    Write-Host ""
    Write-Host "Examples:" -ForegroundColor Green
    Write-Host "  .\docker-helper.ps1 up"
    Write-Host "  .\docker-helper.ps1 logs"
    Write-Host "  .\docker-helper.ps1 down"
    Write-Host ""
}

function Test-Docker {
    try {
        docker ps > $null 2>&1
        return $true
    } catch {
        return $false
    }
}

function Main {
    # Check if Docker is running
    if (-not (Test-Docker)) {
        Write-Host "❌ Docker is not running or not installed!" -ForegroundColor Red
        Write-Host "Please start Docker Desktop and try again." -ForegroundColor Yellow
        exit 1
    }

    switch ($Command.ToLower()) {
        "up" {
            Write-Host "Starting Placement Portal container..." -ForegroundColor Cyan
            docker-compose up -d
            Start-Sleep -Seconds 2
            Write-Host ""
            Write-Host "✅ Container started!" -ForegroundColor Green
            Write-Host "🌐 Open browser: http://localhost:5000" -ForegroundColor Green
            Write-Host ""
        }
        
        "down" {
            Write-Host "Stopping container..." -ForegroundColor Cyan
            docker-compose down
            Write-Host "✅ Container stopped!" -ForegroundColor Green
        }
        
        "logs" {
            Write-Host "Showing live logs... (Press Ctrl+C to stop)" -ForegroundColor Cyan
            docker-compose logs -f
        }
        
        "build" {
            Write-Host "Building Docker image..." -ForegroundColor Cyan
            docker build -t placement-portal:latest .
            Write-Host "✅ Build complete!" -ForegroundColor Green
        }
        
        "rebuild" {
            Write-Host "Rebuilding Docker image (no cache)..." -ForegroundColor Cyan
            docker build --no-cache -t placement-portal:latest .
            Write-Host "✅ Rebuild complete!" -ForegroundColor Green
        }
        
        "restart" {
            Write-Host "Restarting container..." -ForegroundColor Cyan
            docker-compose restart
            Write-Host "✅ Container restarted!" -ForegroundColor Green
        }
        
        "shell" {
            Write-Host "Opening shell in container..." -ForegroundColor Cyan
            docker-compose exec app /bin/sh
        }
        
        "status" {
            Write-Host ""
            Write-Host "Container Status:" -ForegroundColor Green
            docker-compose ps
            Write-Host ""
        }
        
        "stats" {
            Write-Host ""
            Write-Host "Container Resource Usage:" -ForegroundColor Green
            docker stats --no-stream placement-portal-app 2>$null
            if ($LASTEXITCODE -ne 0) {
                Write-Host "Container not running." -ForegroundColor Yellow
            }
            Write-Host ""
        }
        
        "clean" {
            Write-Host "Warning: This will remove containers and images!" -ForegroundColor Yellow
            $confirm = Read-Host "Continue? (y/n)"
            if ($confirm -eq "y") {
                Write-Host "Stopping containers..." -ForegroundColor Cyan
                docker-compose down
                Write-Host "Removing images..." -ForegroundColor Cyan
                docker image prune -a --force
                Write-Host "✅ Cleanup complete!" -ForegroundColor Green
            } else {
                Write-Host "Cancelled." -ForegroundColor Yellow
            }
        }
        
        "test" {
            Write-Host "Testing if app is running..." -ForegroundColor Cyan
            try {
                $response = Invoke-WebRequest -Uri "http://localhost:5000" -UseBasicParsing -TimeoutSec 5 -ErrorAction SilentlyContinue
                if ($response.StatusCode -eq 200) {
                    Write-Host "✅ App is running and responding!" -ForegroundColor Green
                    Write-Host "🌐 Access: http://localhost:5000" -ForegroundColor Green
                } else {
                    Write-Host "⚠️ App responded but with status: $($response.StatusCode)" -ForegroundColor Yellow
                }
            } catch {
                Write-Host "❌ App is not responding or not running" -ForegroundColor Red
                Write-Host "Start with: .\docker-helper.ps1 up" -ForegroundColor Yellow
            }
        }
        
        "" {
            Show-Help
        }
        
        default {
            Write-Host "❌ Unknown command: $Command" -ForegroundColor Red
            Write-Host "Run '.\docker-helper.ps1' for help." -ForegroundColor Yellow
        }
    }
}

Main
