# FindingMENA - Full-Stack Development Guide

## 🎯 Project Status

✅ **Completed**:
- Project structure scaffolded
- Backend API setup with Express + Prisma
- Frontend pages and components created
- Database schema designed
- API client configured
- All dependencies installed

## 📦 What's Installed

### Backend (Express + Prisma)
```
- Express.js 4.18 - Web server
- Prisma 5.7 - ORM
- PostgreSQL - Database
- JWT - Authentication
- Zod - Validation
- TypeScript 5.3 - Type safety
```

### Frontend (Next.js 14)
```
- Next.js 14 - React framework
- React 18.2 - UI library
- Tailwind CSS 3.4 - Styling
- TypeScript 5.3 - Type safety
- Framer Motion - Animations
- NextAuth.js 4.24 - Authentication
- SWR - Data fetching
```

### Shared
```
- TypeScript types and interfaces
- API constants and endpoints
- Validation schemas
```

## 🗂️ Project Structure

```
findingmena/
├── backend/                    # Express API server
│   ├── src/
│   │   ├── index.ts           # Express app entry
│   │   ├── routes/            # API routes
│   │   ├── controllers/       # Request handlers
│   │   ├── middleware/        # Auth, error handling
│   │   ├── services/          # Business logic
│   │   └── utils/             # Helpers
│   ├── prisma/
│   │   ├── schema.prisma      # Database schema
│   │   └── seed.ts            # Sample data
│   └── package.json
├── frontend/                   # Next.js application
│   ├── src/
│   │   ├── app/               # Pages and layouts
│   │   │   ├── page.tsx       # Home
│   │   │   ├── agencies/      # Agency listings
│   │   │   ├── projects/      # Project listings
│   │   │   ├── dashboard/     # User dashboard
│   │   │   └── auth/          # Login/Signup
│   │   ├── components/        # Reusable components
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── AgencyCard.tsx
│   │   │   └── ProjectCard.tsx
│   │   ├── lib/               # Utilities
│   │   │   └── api.ts         # API client
│   │   └── styles/
│   │       └── globals.css    # Global styles
│   └── package.json
├── shared/                     # Shared types and constants
│   ├── types.ts               # TypeScript interfaces
│   ├── constants.ts           # API endpoints, constants
│   └── package.json
├── docker-compose.yml         # PostgreSQL & Redis config
├── dev-start.ps1              # Development startup script
└── README.md                  # Project documentation
```

## 🚀 Quick Start

### 1. Start Docker Services
```powershell
docker-compose up -d
```

### 2. Setup Backend
```powershell
cd backend
cp .env.example .env
npm run migrate
npm run seed
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Setup Frontend (in a new terminal)
```powershell
cd frontend
npm run dev
```

The frontend will run on `http://localhost:3000`

### Or use the automated script:
```powershell
.\dev-start.ps1
```

## 📚 Available Routes

### Backend API (v1)

#### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user

#### Agencies
- `GET /api/v1/agencies` - List agencies with filters
- `GET /api/v1/agencies/:id` - Get agency details
- `PUT /api/v1/agencies/:id` - Update agency (protected)

#### Projects
- `GET /api/v1/projects` - List all projects
- `POST /api/v1/projects` - Create project (protected)
- `GET /api/v1/projects/:id` - Get project details
- `PUT /api/v1/projects/:id` - Update project (protected)

#### Reviews
- `GET /api/v1/reviews` - List reviews
- `GET /api/v1/reviews/agency/:agencyId` - Get reviews for agency
- `POST /api/v1/reviews` - Create review (protected)

#### Users
- `GET /api/v1/users/me` - Get current user (protected)
- `GET /api/v1/users/:id` - Get user by ID
- `PUT /api/v1/users/:id` - Update user (protected)

### Frontend Pages

- `/` - Home page
- `/agencies` - Browse agencies
- `/projects` - Browse projects
- `/projects/new` - Create new project (coming soon)
- `/auth/login` - Login page
- `/auth/signup` - Signup page
- `/dashboard` - User dashboard

## 📝 Environment Setup

### Backend (.env)
```
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/sortlist"
JWT_SECRET="your_jwt_secret_key"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your_nextauth_secret"
NODE_ENV="development"
PORT=5000
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL="http://localhost:5000"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your_nextauth_secret"
```

## 🔧 Development Commands

### Backend
```bash
cd backend

npm run dev          # Start development server with hot reload
npm run build        # Build TypeScript
npm run start        # Run built server
npm run migrate      # Run database migrations
npm run seed         # Seed database with sample data
npm run test         # Run tests
npm run lint         # Run ESLint
```

### Frontend
```bash
cd frontend

npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript type checking
```

### Shared
```bash
cd shared

npm install          # Install dependencies
```

## 🗄️ Database

### Models
- **User** - Users (clients, agencies, admins)
- **AgencyProfile** - Agency details and info
- **Project** - Projects posted by clients
- **Review** - Reviews from clients to agencies
- **ProjectMatch** - AI-based project to agency matching
- **PortfolioItem** - Agency portfolio items
- **Category** - Service categories
- **Service** - Available services
- **Message** - Direct messages
- **Notification** - User notifications

### Sample Data
The database is seeded with:
- 2 test clients
- 2 test agencies with profiles
- 2 sample projects
- 2 reviews
- 5 categories
- 4 services

Test credentials:
- Email: `client1@example.com` / Password: `password123`
- Email: `agency1@example.com` / Password: `password123`

## 🔐 Authentication

### JWT Tokens
- Tokens expire after 7 days
- Included in `Authorization` header as `Bearer <token>`
- Stored in localStorage on frontend

### Protected Routes
- `/api/v1/projects` (POST) - Create projects
- `/api/v1/agencies/:id` (PUT) - Update agency
- `/api/v1/reviews` (POST) - Create reviews
- `/dashboard` - User dashboard

## 📊 API Response Format

### Success Response
```json
{
  "data": { ... },
  "message": "Success"
}
```

### Error Response
```json
{
  "error": "Error message",
  "statusCode": 400
}
```

### Paginated Response
```json
{
  "items": [ ... ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "pages": 5
  }
}
```

## 🧪 Testing API Endpoints

### Using cURL
```bash
# Register
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","name":"Test User","password":"password123","role":"CLIENT"}'

# Login
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"client1@example.com","password":"password123"}'

# Get agencies
curl http://localhost:5000/api/v1/agencies
```

### Using Postman
1. Import the API endpoints into Postman
2. Set up environment variables for `base_url` and `token`
3. Use the provided collection for testing

## 🎨 Styling

### Tailwind CSS
- Custom color theme (blue, primary colors)
- Responsive design with mobile-first approach
- Utility-first CSS framework
- Custom animations and transitions

### Colors
- Primary: `#0066FF` (Blue)
- Secondary: `#00D4FF` (Cyan)
- Accent: `#FF6B35` (Orange)

## 📦 Deployment

### Frontend (Vercel)
```bash
cd frontend
npm run build
# Connect repository to Vercel dashboard
# Automatic deployments on push
```

### Backend (Render/AWS)
```bash
cd backend
npm run build
# Deploy to Render, Heroku, or AWS
# Set environment variables in hosting platform
```

### Database (PostgreSQL)
- Use managed PostgreSQL service (AWS RDS, Render, Supabase)
- Run migrations on deploy: `npm run migrate:prod`

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Backend (5000)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Frontend (3000)
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Database Connection Error
1. Ensure Docker is running: `docker ps`
2. Check PostgreSQL container: `docker logs sortlist_postgres`
3. Verify DATABASE_URL in .env

### Build Errors
1. Clear node_modules: `rm -r node_modules && npm install`
2. Clear cache: `npm cache clean --force`
3. Check Node version: `node -v` (should be 18+)

## 📚 Next Steps

1. ✅ **Setup** - Install dependencies
2. ✅ **Database** - Run migrations and seed
3. ✅ **Development** - Start dev servers
4. ⏭️ **Features to implement**:
   - NextAuth.js authentication
   - Real-time messaging with Socket.io
   - Advanced search and filtering
   - Admin dashboard
   - Blog/CMS integration
   - Payment processing
   - Email notifications
   - Performance optimization
   - E2E testing
   - CI/CD pipeline

## 📞 Support

For issues or questions:
1. Check the README.md
2. Review environment variables
3. Check Docker logs
4. Review error messages in terminal
5. Open an issue on GitHub

## 📄 License

MIT License - See LICENSE file for details

---

**Happy Coding! 🎉**

For more information, visit the [README.md](./README.md) file.
