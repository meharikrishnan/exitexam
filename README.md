# TaskMaster - Full-Stack Task Management App

A premium MERN stack application featuring session-based authentication and full CRUD functionality.

## Features
- **Authentication**: Registration and Login using `express-session` (No JWT).
- **Security**: Passwords hashed with `bcryptjs`.
- **Database**: MongoDB integration for users and tasks.
- **UI/UX**: Modern glassmorphism design with responsive components.
- **Protected Routes**: React Router guards for authenticated access.

## Setup Instructions

### 1. Prerequisites
- Node.js installed
- MongoDB installed and running locally on port 27017

### 2. Backend Setup
```bash
cd backend
npm install
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## Environment Variables
The backend requires a `.env` file with:
- `PORT=5000`
- `MONGODB_URI=mongodb://127.0.0.1:27017/task_management`
- `SESSION_SECRET=your_secret_key`
- `FRONTEND_URL=http://localhost:5173`
