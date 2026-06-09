# Task Manager — Full-Stack Project #2

A full-stack task manager: **React + TypeScript** frontend, **Node.js + Express** REST API, JSON file persistence.

## Tech stack

| Layer | Tech |
|-------|------|
| Frontend | React, TypeScript, Vite |
| Backend | Node.js, Express, TypeScript |
| API | REST (GET, POST, PATCH, DELETE) |
| Storage | JSON file (`server/src/data/tasks.json`) |

## Local development (two terminals)

**Terminal 1 — API:**
```powershell
cd server
npm.cmd install
npm.cmd run dev
```

**Terminal 2 — React UI:**
```powershell
cd client
npm.cmd install
npm.cmd run dev
```

Open **http://localhost:5174**

## Deploy to Render (free)

One URL serves both the React app and the API.

### 1. Push to GitHub

```powershell
cd "c:\Users\throw\OneDrive\Documents\Cursor Projects\task-manager"
git init
git add .
git commit -m "Task Manager full-stack app"
```

Create a repo on GitHub named `task-manager`, then:

```powershell
git remote add origin https://github.com/throwerderricka-arch/task-manager.git
git branch -M main
git push -u origin main
```

### 2. Deploy on Render

1. Go to [render.com](https://render.com) → Sign up with GitHub
2. **New +** → **Web Service**
3. Connect your `task-manager` repo
4. Settings:

| Field | Value |
|-------|-------|
| **Name** | task-manager |
| **Root Directory** | *(leave blank)* |
| **Runtime** | Node |
| **Build Command** | `cd client && npm install && npm run build && cd ../server && npm install && npm run build` |
| **Start Command** | `cd server && npm start` |
| **Instance Type** | Free |

5. **Environment** → Add variable:
   - `NODE_ENV` = `production`

6. Click **Create Web Service**

Your live URL will be like: `https://task-manager-xxxx.onrender.com`

> Free tier sleeps after inactivity — first visit may take ~30 seconds to wake up.

## Project structure

```
task-manager/
├── client/          React frontend
├── server/          Express API
├── package.json     Root build scripts
└── README.md
```
