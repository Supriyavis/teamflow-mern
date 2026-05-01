# TeamFlow — MERN Stack Team Task Manager

A full-stack team task manager built with MongoDB, Express, React, and Node.js.

## Folder Structure

```
teamflow-mern/
├── backend/                    # Node.js + Express API
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js   # Register, login, get me
│   │   ├── projectController.js
│   │   ├── taskController.js
│   │   └── statsController.js  # Dashboard stats
│   ├── middleware/
│   │   └── auth.js             # JWT auth + admin guard
│   ├── models/
│   │   ├── User.js             # Mongoose schema
│   │   ├── Project.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── projects.js
│   │   ├── tasks.js
│   │   └── stats.js
│   ├── .env.example
│   ├── package.json
│   └── server.js               # Entry point
│
└── frontend/                   # React + Vite
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── common/
    │   │   │   ├── ProtectedRoute.jsx
    │   │   │   ├── StatusBadge.jsx
    │   │   │   └── PriorityBadge.jsx
    │   │   └── layout/
    │   │       └── AppLayout.jsx   # Sidebar + main layout
    │   ├── context/
    │   │   └── AuthContext.jsx     # JWT auth state
    │   ├── hooks/
    │   │   ├── useProjects.js      # React Query hooks
    │   │   ├── useTasks.js
    │   │   ├── useUsers.js
    │   │   └── useStats.js
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── About.jsx
    │   │   ├── auth/
    │   │   │   ├── Login.jsx
    │   │   │   └── Signup.jsx
    │   │   ├── dashboard/
    │   │   │   └── Dashboard.jsx
    │   │   ├── projects/
    │   │   │   ├── Projects.jsx
    │   │   │   └── ProjectDetail.jsx
    │   │   ├── tasks/
    │   │   │   ├── Tasks.jsx
    │   │   │   └── TaskDetail.jsx
    │   │   └── team/
    │   │       └── Team.jsx
    │   ├── services/
    │   │   └── api.js              # Axios instance with auth interceptor
    │   ├── App.jsx                 # Router + routes
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── postcss.config.js
```

## Setup

### 1. Backend

```bash
cd backend
cp .env.example .env
# Edit .env: set MONGO_URI and JWT_SECRET
npm install
npm run dev       # Starts on port 5000
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev       # Starts on port 3000 (proxies /api to localhost:5000)
```

### 3. Open

Visit `http://localhost:3000`

## API Routes

| Method | Path                   | Auth     | Role  |
|--------|------------------------|----------|-------|
| POST   | /api/auth/register     | No       | —     |
| POST   | /api/auth/login        | No       | —     |
| GET    | /api/auth/me           | Yes      | Any   |
| GET    | /api/users             | Yes      | Admin |
| GET    | /api/projects          | Yes      | Any   |
| POST   | /api/projects          | Yes      | Admin |
| PUT    | /api/projects/:id      | Yes      | Admin |
| DELETE | /api/projects/:id      | Yes      | Admin |
| GET    | /api/tasks             | Yes      | Any   |
| POST   | /api/tasks             | Yes      | Admin |
| PUT    | /api/tasks/:id         | Yes      | Any*  |
| DELETE | /api/tasks/:id         | Yes      | Admin |
| GET    | /api/stats/dashboard   | Yes      | Any   |
| GET    | /api/stats/projects    | Yes      | Any   |

*Members can only update `status` on their own assigned tasks.

## Tech Stack

- **MongoDB** + Mongoose
- **Express.js** 4
- **React** 18 + Vite 5
- **Node.js** 18+
- **Tailwind CSS** 3
- **React Router** 6
- **TanStack Query** 5
- **Axios**
- **Recharts** (dashboard chart)
- **JWT** + **bcryptjs**
