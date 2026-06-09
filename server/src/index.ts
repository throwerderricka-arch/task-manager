import express from 'express'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'
import { tasksRouter } from './routes/tasks.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = process.env.PORT || 3001
const isProduction = process.env.NODE_ENV === 'production'

app.use(cors())
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', message: 'Task Manager API is running' })
})

app.use('/api/tasks', tasksRouter)

/**
 * Production: serve the built React app from one server.
 * Why? One URL for portfolio demos — frontend + API together.
 * In dev, React runs separately on port 5174 with Vite proxy.
 */
if (isProduction) {
  const clientDist = path.join(__dirname, '../../client/dist')
  app.use(express.static(clientDist))
  app.get('*', (_req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'))
  })
}

app.listen(PORT, () => {
  console.log(
    isProduction
      ? `Task Manager live on port ${PORT}`
      : `Task Manager API running at http://localhost:${PORT}`,
  )
})
