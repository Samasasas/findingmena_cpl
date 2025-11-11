#!/usr/bin/env pwsh
# Development startup script for FindingMENA

Write-Host "🚀 Starting FindingMENA Development Environment..." -ForegroundColor Green
Write-Host ""

# Check if Docker is running
Write-Host "📦 Checking Docker..." -ForegroundColor Blue
docker ps > $null 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "⚠️  Docker is not running. Please start Docker and try again." -ForegroundColor Yellow
    exit 1
}

# Start PostgreSQL and Redis
Write-Host "🐘 Starting PostgreSQL and Redis..." -ForegroundColor Blue
docker-compose up -d
Start-Sleep -Seconds 3

# Check database connection
Write-Host "✅ Docker services started" -ForegroundColor Green
Write-Host ""

# Install dependencies if needed
Write-Host "📥 Checking dependencies..." -ForegroundColor Blue

@("backend", "frontend", "shared") | ForEach-Object {
    if (!(Test-Path "$_/node_modules")) {
        Write-Host "Installing $_ dependencies..." -ForegroundColor Yellow
        cd $_
        npm install
        cd ..
    }
}

Write-Host "✅ Dependencies ready" -ForegroundColor Green
Write-Host ""

# Run migrations in backend
Write-Host "🗄️  Running database migrations..." -ForegroundColor Blue
cd backend
npm run prisma:generate
npm run migrate
npm run seed
cd ..
Write-Host "✅ Database setup complete" -ForegroundColor Green
Write-Host ""

# Start servers
Write-Host "🎯 Starting development servers..." -ForegroundColor Green
Write-Host ""
Write-Host "Backend will run on: http://localhost:5000" -ForegroundColor Cyan
Write-Host "Frontend will run on: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Starting backend in new window..." -ForegroundColor Yellow
Start-Process pwsh -ArgumentList "-NoExit", "-Command", "cd d:\findingmena\backend; npm run dev"

Start-Sleep -Seconds 2

Write-Host "Starting frontend in new window..." -ForegroundColor Yellow
Start-Process pwsh -ArgumentList "-NoExit", "-Command", "cd d:\findingmena\frontend; npm run dev"

Write-Host ""
Write-Host "✅ Development environment started!" -ForegroundColor Green
Write-Host "Open http://localhost:3000 in your browser to view the app." -ForegroundColor Cyan
