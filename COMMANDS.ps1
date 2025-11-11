#!/usr/bin/env pwsh
# FindingMENA - Commands Reference

Write-Host "
███████╗██╗███╗   ██╗██████╗ ██╗███╗   ██╗ ██████╗ ███╗   ███╗███████╗███╗   ██╗ █████╗ 
██╔════╝██║████╗  ██║██╔══██╗██║████╗  ██║██╔════╝ ████╗ ████║██╔════╝████╗  ██║██╔══██╗
█████╗  ██║██╔██╗ ██║██║  ██║██║██╔██╗ ██║██║  ███╗██╔████╔██║█████╗  ██╔██╗ ██║███████║
██╔══╝  ██║██║╚██╗██║██║  ██║██║██║╚██╗██║██║   ██║██║╚██╔╝██║██╔══╝  ██║╚██╗██║██╔══██║
██║     ██║██║ ╚████║██████╔╝██║██║ ╚████║╚██████╔╝██║ ╚═╝ ██║███████╗██║ ╚████║██║  ██║
╚═╝     ╚═╝╚═╝  ╚═══╝╚═════╝ ╚═╝╚═╝  ╚═══╝ ╚═════╝ ╚═╝     ╚═╝╚══════╝╚═╝  ╚═══╝╚═╝  ╚═╝
                                                                                         
" -ForegroundColor Cyan

Write-Host "📚 Quick Command Reference" -ForegroundColor Green
Write-Host ""

# Check current directory
$location = Get-Location

Write-Host "Current Location: $location" -ForegroundColor Yellow
Write-Host ""

Write-Host "=== ⚡ QUICK START (ONE-LINER) ===" -ForegroundColor Cyan
Write-Host ".\dev-start.ps1" -ForegroundColor Green
Write-Host ""

Write-Host "=== 📦 STEP 1: START DOCKER ===" -ForegroundColor Blue
Write-Host "docker-compose up -d" -ForegroundColor Green
Write-Host ""

Write-Host "=== 🗄️  STEP 2: SETUP DATABASE ===" -ForegroundColor Blue
Write-Host "cd backend" -ForegroundColor Green
Write-Host "npm run prisma:generate" -ForegroundColor Green
Write-Host "npm run migrate" -ForegroundColor Green
Write-Host "npm run seed" -ForegroundColor Green
Write-Host ""

Write-Host "=== 🚀 STEP 3: START BACKEND (TERMINAL 1) ===" -ForegroundColor Blue
Write-Host "cd backend" -ForegroundColor Green
Write-Host "npm run dev" -ForegroundColor Green
Write-Host "# Will run on http://localhost:5000" -ForegroundColor Gray
Write-Host ""

Write-Host "=== 🎨 STEP 4: START FRONTEND (TERMINAL 2) ===" -ForegroundColor Blue
Write-Host "cd frontend" -ForegroundColor Green
Write-Host "npm run dev" -ForegroundColor Green
Write-Host "# Will run on http://localhost:3000" -ForegroundColor Gray
Write-Host ""

Write-Host "=== 🌐 ACCESS POINTS ===" -ForegroundColor Green
Write-Host "Frontend:      http://localhost:3000" -ForegroundColor Cyan
Write-Host "Backend API:   http://localhost:5000/api/v1" -ForegroundColor Cyan
Write-Host "Health Check:  http://localhost:5000/health" -ForegroundColor Cyan
Write-Host ""

Write-Host "=== 🧪 TEST CREDENTIALS ===" -ForegroundColor Green
Write-Host "Email:    client1@example.com" -ForegroundColor Cyan
Write-Host "Password: password123" -ForegroundColor Cyan
Write-Host ""

Write-Host "=== 📚 COMMON BACKEND COMMANDS ===" -ForegroundColor Blue
Write-Host "npm run dev              - Start dev server with hot reload" -ForegroundColor Green
Write-Host "npm run build            - Build TypeScript" -ForegroundColor Green
Write-Host "npm run start            - Run built server" -ForegroundColor Green
Write-Host "npm run migrate          - Run Prisma migrations" -ForegroundColor Green
Write-Host "npm run seed             - Seed database with sample data" -ForegroundColor Green
Write-Host "npm run test             - Run tests" -ForegroundColor Green
Write-Host "npm run lint             - Run ESLint" -ForegroundColor Green
Write-Host ""

Write-Host "=== 📚 COMMON FRONTEND COMMANDS ===" -ForegroundColor Blue
Write-Host "npm run dev              - Start dev server with HMR" -ForegroundColor Green
Write-Host "npm run build            - Build for production" -ForegroundColor Green
Write-Host "npm run start            - Start production server" -ForegroundColor Green
Write-Host "npm run lint             - Run ESLint" -ForegroundColor Green
Write-Host "npm run type-check       - Check TypeScript types" -ForegroundColor Green
Write-Host ""

Write-Host "=== 📚 DOCKER COMMANDS ===" -ForegroundColor Blue
Write-Host "docker-compose up -d     - Start all services" -ForegroundColor Green
Write-Host "docker-compose down      - Stop all services" -ForegroundColor Green
Write-Host "docker-compose logs -f   - Follow logs" -ForegroundColor Green
Write-Host "docker ps                - List running containers" -ForegroundColor Green
Write-Host "docker logs <container>  - View specific container logs" -ForegroundColor Green
Write-Host ""

Write-Host "=== 🧪 API ENDPOINTS ===" -ForegroundColor Blue
Write-Host "POST   /api/v1/auth/register       - Register new user" -ForegroundColor Green
Write-Host "POST   /api/v1/auth/login         - Login user" -ForegroundColor Green
Write-Host "GET    /api/v1/agencies           - List agencies" -ForegroundColor Green
Write-Host "GET    /api/v1/agencies/:id       - Get agency details" -ForegroundColor Green
Write-Host "GET    /api/v1/projects           - List projects" -ForegroundColor Green
Write-Host "POST   /api/v1/projects           - Create project" -ForegroundColor Green
Write-Host "GET    /api/v1/reviews            - List reviews" -ForegroundColor Green
Write-Host "POST   /api/v1/reviews            - Create review" -ForegroundColor Green
Write-Host ""

Write-Host "=== 🔧 ENVIRONMENT SETUP ===" -ForegroundColor Blue
Write-Host "Backend:  Copy backend/.env.example -> backend/.env" -ForegroundColor Green
Write-Host "Frontend: Copy frontend/.env.example -> frontend/.env.local" -ForegroundColor Green
Write-Host ""

Write-Host "=== 📂 PROJECT STRUCTURE ===" -ForegroundColor Blue
Write-Host "backend/           - Express API server" -ForegroundColor Green
Write-Host "frontend/          - Next.js application" -ForegroundColor Green
Write-Host "shared/            - Shared types & constants" -ForegroundColor Green
Write-Host "docker-compose.yml - PostgreSQL & Redis config" -ForegroundColor Green
Write-Host ""

Write-Host "=== 📖 DOCUMENTATION ===" -ForegroundColor Blue
Write-Host "README.md           - Project overview" -ForegroundColor Green
Write-Host "DEVELOPMENT.md      - Detailed development guide" -ForegroundColor Green
Write-Host "QUICKSTART.md       - Quick reference" -ForegroundColor Green
Write-Host "PROJECT_SUMMARY.md  - Completion summary" -ForegroundColor Green
Write-Host ""

Write-Host "=== ❓ TROUBLESHOOTING ===" -ForegroundColor Blue
Write-Host ""
Write-Host "Port already in use?" -ForegroundColor Yellow
Write-Host "  netstat -ano | findstr :3000" -ForegroundColor Green
Write-Host "  taskkill /PID <PID> /F" -ForegroundColor Green
Write-Host ""
Write-Host "Docker not found?" -ForegroundColor Yellow
Write-Host "  Make sure Docker Desktop is installed and running" -ForegroundColor Green
Write-Host ""
Write-Host "Database connection error?" -ForegroundColor Yellow
Write-Host "  docker-compose up -d" -ForegroundColor Green
Write-Host "  Wait 10 seconds for database to start" -ForegroundColor Green
Write-Host ""
Write-Host "Dependencies missing?" -ForegroundColor Yellow
Write-Host "  cd backend && npm install" -ForegroundColor Green
Write-Host "  cd ../frontend && npm install" -ForegroundColor Green
Write-Host ""

Write-Host "=== 🎯 NEXT STEPS ===" -ForegroundColor Cyan
Write-Host "1. Run: docker-compose up -d" -ForegroundColor Yellow
Write-Host "2. Run: cd backend && npm run migrate && npm run seed" -ForegroundColor Yellow
Write-Host "3. Run: npm run dev (in backend terminal)" -ForegroundColor Yellow
Write-Host "4. Run: npm run dev (in frontend terminal)" -ForegroundColor Yellow
Write-Host "5. Open: http://localhost:3000" -ForegroundColor Yellow
Write-Host "6. Test login with: client1@example.com / password123" -ForegroundColor Yellow
Write-Host ""

Write-Host "✅ Ready to develop! Happy coding! 🚀" -ForegroundColor Green
