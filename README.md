# 🚀 FindingMENA - Sortlist Clone

A full-stack web application connecting agencies with clients. Built with Next.js 14, Express, Prisma, and PostgreSQL.

## 📋 Features

- **Agency Directory**: Browse and filter agencies by category, location, budget, and rating
- **Dynamic Agency Profiles**: Detailed agency pages with portfolio, services, and reviews
- **Project Posting**: Multi-step form for clients to post projects and get agency matches
- **Client Dashboard**: Manage posted projects, shortlist, and messages
- **Agency Dashboard**: Manage profile, inquiries, reviews, and analytics
- **Authentication**: NextAuth.js with email/password and OAuth (Google, LinkedIn)
- **Admin Panel**: User management, agency verification, and site analytics
- **Reviews & Ratings**: Client reviews for agencies with star ratings
- **Real-time Messaging**: Socket.io-based chat between clients and agencies
- **Blog**: MDX-powered blog with category filters
- **SEO Optimized**: Open Graph metadata, sitemap, robots.txt, and schema markup
- **Performance**: Image optimization, lazy loading, and ISR

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Authentication**: NextAuth.js
- **Data Fetching**: SWR / React Query
- **Forms**: React Hook Form + Zod validation

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **ORM**: Prisma
- **Database**: PostgreSQL
- **Authentication**: JWT + NextAuth integration
- **Real-time**: Socket.io
- **Validation**: Zod
- **Testing**: Jest + Supertest

### Infrastructure
- **Database**: PostgreSQL (Docker)
- **Cache**: Redis (Docker)
- **Deployment**: Vercel (Frontend), Render (Backend)
- **CI/CD**: GitHub Actions

## 📂 Project Structure

```
findingmena/
├── frontend/                 # Next.js 14 application
│   ├── src/
│   │   ├── app/             # App router pages and layouts
│   │   ├── components/      # Reusable React components
│   │   ├── lib/             # Utilities, helpers, API clients
│   │   ├── styles/          # Global styles and theme
│   │   └── hooks/           # Custom React hooks
│   ├── public/              # Static assets
│   ├── .env.example         # Environment variables template
│   └── package.json
├── backend/                  # Express API server
│   ├── src/
│   │   ├── routes/          # API route handlers
│   │   ├── controllers/     # Business logic
│   │   ├── middleware/      # Express middleware
│   │   ├── services/        # External services (email, auth)
│   │   ├── utils/           # Utility functions
│   │   └── types/           # TypeScript interfaces
│   ├── prisma/
│   │   ├── schema.prisma    # Database schema
│   │   └── migrations/      # Database migrations
│   ├── tests/               # Test files
│   ├── .env.example         # Environment variables template
│   └── package.json
├── shared/                   # Shared code
│   ├── types.ts             # Shared TypeScript interfaces
│   ├── constants.ts         # Shared constants
│   └── package.json
├── docker-compose.yml       # PostgreSQL and Redis configuration
├── .github/
│   ├── copilot-instructions.md  # Project setup guide
│   └── workflows/           # GitHub Actions CI/CD
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm/yarn
- Docker and Docker Compose
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd findingmena
   ```

2. **Install dependencies**
   ```bash
   # Frontend
   cd frontend && npm install

   # Backend
   cd ../backend && npm install

   # Shared
   cd ../shared && npm install
   ```

3. **Setup environment variables**
   
   Create `.env` in backend:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/sortlist"
   JWT_SECRET="your_jwt_secret_key"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your_nextauth_secret"
   NODE_ENV="development"
   PORT=5000
   ```

   Create `.env.local` in frontend:
   ```env
   NEXT_PUBLIC_API_URL="http://localhost:5000"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your_nextauth_secret"
   ```

4. **Start PostgreSQL and Redis**
   ```bash
   docker-compose up -d
   ```

5. **Run database migrations**
   ```bash
   cd backend
   npm run migrate
   npm run seed
   ```

6. **Start development servers**
   
   In one terminal:
   ```bash
   cd frontend && npm run dev
   ```

   In another terminal:
   ```bash
   cd backend && npm run dev
   ```

7. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api/v1

## 📖 API Documentation

### Base URL
`http://localhost:5000/api/v1`

### Endpoints

#### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/refresh` - Refresh JWT token
- `POST /auth/logout` - Logout user

#### Agencies
- `GET /agencies` - List all agencies with filters
- `GET /agencies/:id` - Get agency by ID
- `PUT /agencies/:id` - Update agency profile
- `POST /agencies` - Create new agency

#### Projects
- `GET /projects` - List all projects
- `POST /projects` - Create new project
- `GET /projects/:id` - Get project by ID
- `PUT /projects/:id` - Update project
- `DELETE /projects/:id` - Delete project

#### Reviews
- `GET /reviews` - List reviews
- `POST /reviews` - Create review
- `GET /reviews/:id` - Get review by ID

#### Users
- `GET /users/me` - Get current user profile
- `PUT /users/:id` - Update user profile
- `DELETE /users/:id` - Delete user

## 🔐 Authentication

The app uses **NextAuth.js** for authentication with:
- Email/password signup and login
- OAuth providers (Google, LinkedIn)
- JWT tokens for API security
- Role-based access control (admin, agency, client)

## 🧪 Testing

### Frontend
```bash
cd frontend
npm run test
npm run test:watch
```

### Backend
```bash
cd backend
npm run test
npm run test:coverage
```

### E2E Testing
```bash
npm run test:e2e
```

## 📦 Deployment

### Frontend (Vercel)
```bash
cd frontend
npm run build
# Connect to Vercel via CLI
```

### Backend (Render)
```bash
cd backend
npm run build
# Deploy to Render dashboard
```

## 📝 Development Guidelines

- **TypeScript**: All code should be typed
- **Code Style**: Follow ESLint configuration
- **Components**: Use functional components with hooks
- **Styling**: Use Tailwind CSS utility classes
- **Database**: Always create migrations for schema changes
- **API**: RESTful endpoints under `/api/v1`
- **Error Handling**: Implement proper error boundaries and logging

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit changes (`git commit -m 'Add amazing feature'`)
3. Push to branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📧 Support

For support, email support@findingmena.com or open an issue on GitHub.
