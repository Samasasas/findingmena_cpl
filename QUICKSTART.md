# 🚀 Quick Reference - FindingMENA

## Installation Checklist

- [x] Project scaffolded
- [x] Dependencies installed (backend, frontend, shared)
- [ ] Environment variables configured
- [ ] Docker started
- [ ] Database migrations run
- [ ] Sample data seeded
- [ ] Development servers running

## Fast Setup (5 minutes)

### 1. Configure Environment
```bash
# Backend
cd backend
cp .env.example .env
# Edit .env with your settings

# Frontend
cd ../frontend
cp .env.example .env.local
# Edit .env.local with your settings
```

### 2. Start Docker
```bash
docker-compose up -d
# Wait 10 seconds for services to start
```

### 3. Setup Database (Backend)
```bash
cd backend
npm run prisma:generate
npm run migrate
npm run seed
```

### 4. Start Servers
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### 5. Visit in Browser
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api/v1
- Health Check: http://localhost:5000/health

## Key Files & Directories

```
Backend:
- src/index.ts          → Server entry point
- prisma/schema.prisma  → Database schema
- src/routes/           → API endpoints
- src/middleware/       → Auth & error handling

Frontend:
- src/app/page.tsx      → Home page
- src/components/       → Reusable components
- src/lib/api.ts        → API client
- tailwind.config.js    → Tailwind theme

Shared:
- types.ts              → TypeScript interfaces
- constants.ts          → API endpoints
```

## Common Commands

```bash
# Backend
cd backend
npm run dev              # Start dev server
npm run migrate          # Run migrations
npm run seed             # Seed database
npm run build            # Build TypeScript
npm run prisma:generate  # Generate Prisma client

# Frontend
cd frontend
npm run dev              # Start dev server
npm run build            # Build for production
npm run lint             # Check code style

# Docker
docker-compose up -d     # Start services
docker-compose down      # Stop services
docker-compose logs -f   # View logs
```

## Default Test Credentials

```
Email: client1@example.com
Password: password123

Email: agency1@example.com
Password: password123
```

## API Endpoints Quick Guide

```
GET  /api/v1/agencies              # List agencies
GET  /api/v1/agencies/:id          # Agency details
POST /api/v1/auth/login            # Login
POST /api/v1/projects              # Create project
GET  /api/v1/projects              # List projects
POST /api/v1/reviews               # Submit review
GET  /api/v1/users/me              # Get current user
```

## Useful Links

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- API Docs: Check DEVELOPMENT.md
- Types: shared/types.ts
- Constants: shared/constants.ts

## Common Issues

**Issue: Port already in use**
```bash
# Kill process on port
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Issue: Database connection failed**
```bash
# Check Docker
docker ps
docker logs sortlist_postgres
```

**Issue: Dependencies not installed**
```bash
cd backend && npm install
cd ../frontend && npm install
```

## Next Steps After Setup

1. ✅ Complete initial setup above
2. Test authentication (try login)
3. Explore API endpoints
4. Customize Tailwind colors
5. Implement NextAuth.js
6. Add form validation
7. Setup Socket.io for messaging
8. Deploy to production

## Environment Variables

### Backend (.env)
```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/sortlist
JWT_SECRET=your_secret_key_here
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_secret_key_here
NODE_ENV=development
PORT=5000
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_secret_key_here
```

## Logs & Debugging

```bash
# Backend logs
npm run dev              # Shows all output

# Frontend logs
npm run dev              # Shows all output

# Docker logs
docker-compose logs -f   # Follow all service logs
docker logs sortlist_postgres  # Specific service

# Database query logging
# Edit prisma/schema.prisma and add logging:
# log: ["query", "error", "info", "warn"]
```

---

**Ready to go! 🎉 Start with "Fast Setup" section above.**

For detailed information, see DEVELOPMENT.md
