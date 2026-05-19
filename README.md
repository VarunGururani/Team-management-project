# Team Project Management System

A production-style Team Project Management application built with the **MERN stack** and modern DevOps practices.

## Features

- **User Authentication** - Register/Login with JWT tokens
- **Project Management** - Create, update, delete projects with team members
- **Task Management** - Full CRUD with status tracking (To Do, In Progress, In Review, Done)
- **Task Board** - Kanban-style board per project with drag-and-drop status changes
- **Dashboard** - Overview with statistics and recent activity
- **Role-based Access** - Admin, Manager, and Member roles

## Technology Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js + Vite |
| Backend | Node.js + Express.js |
| Database | MongoDB Atlas |
| Containerization | Docker |
| Orchestration | Kubernetes (Minikube) |
| CI/CD | GitHub Actions + Jenkins |

## Project Structure

```
Team-management-project/
├── backend/                # Express.js API
│   ├── src/
│   │   ├── config/        # Database configuration
│   │   ├── middleware/    # Auth middleware
│   │   ├── models/        # Mongoose models
│   │   ├── routes/        # API routes
│   │   └── server.js      # Entry point
│   ├── Dockerfile
│   └── package.json
├── frontend/              # React.js SPA
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── context/       # Auth context
│   │   ├── pages/         # Page components
│   │   └── services/      # API service
│   ├── Dockerfile
│   └── package.json
├── k8s/                   # Kubernetes manifests
│   ├── namespace.yaml
│   ├── mongodb-deployment.yaml
│   ├── backend-deployment.yaml
│   ├── frontend-deployment.yaml
│   ├── ingress.yaml
│   └── deploy.sh
├── .github/workflows/     # GitHub Actions CI/CD
├── docker-compose.yml     # Local development
├── Jenkinsfile           # Jenkins pipeline
└── README.md
```

## Quick Start

### Prerequisites

- Node.js 18+
- Docker & Docker Compose
- MongoDB Atlas account (or local MongoDB)

### Local Development (without Docker)

```bash
# Backend
cd backend
cp .env.example .env   # Edit with your MongoDB URI
npm install
npm run dev

# Frontend (separate terminal)
cd frontend
npm install
npm run dev
```

### Docker Compose (Recommended)

```bash
# Start all services
docker-compose up --build

# Access:
# Frontend: http://localhost:3000
# Backend API: http://localhost:5000
```

### Kubernetes (Minikube)

```bash
# Start minikube and deploy
./k8s/deploy.sh

# Access via:
minikube service frontend -n team-management --url
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Projects
- `GET /api/projects` - List user's projects
- `POST /api/projects` - Create project
- `GET /api/projects/:id` - Get project details
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project
- `POST /api/projects/:id/members` - Add team member

### Tasks
- `GET /api/tasks` - List tasks (filter by project/status)
- `POST /api/tasks` - Create task
- `GET /api/tasks/:id` - Get task details
- `PUT /api/tasks/:id` - Update task
- `PATCH /api/tasks/:id/status` - Update task status
- `DELETE /api/tasks/:id` - Delete task

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
NODE_ENV=development
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## CI/CD Pipeline

### GitHub Actions
- Runs on every push to `main` or PR
- Backend: install, test
- Frontend: install, build
- Docker: build & push to GitHub Container Registry
- Deploy notification

### Jenkins
- Parallel dependency installation
- Frontend build with `npx vite build`
- Docker image build and tagging
- Automated deployment via docker-compose

## Deployment (Free Tier)

- **Database**: MongoDB Atlas (Free M0 cluster)
- **Container Registry**: GitHub Container Registry (free for public repos)
- **CI/CD**: GitHub Actions (2000 min/month free)
- **Orchestration**: Minikube (local Kubernetes)

## License

MIT
