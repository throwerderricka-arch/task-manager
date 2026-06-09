import { Router } from 'express'
import {
  createTask,
  deleteTask,
  getAllTasks,
  getTaskById,
  updateTask,
} from '../data/store.js'

/**
 * Router = a mini-app that groups related routes together.
 * All routes here are mounted at /api/tasks in index.ts
 */
export const tasksRouter = Router()

// GET /api/tasks — return all tasks
tasksRouter.get('/', (_req, res) => {
  res.json(getAllTasks())
})

// GET /api/tasks/:id — return one task
tasksRouter.get('/:id', (req, res) => {
  const task = getTaskById(req.params.id)
  if (!task) {
    res.status(404).json({ error: 'Task not found' })
    return
  }
  res.json(task)
})

// POST /api/tasks — create a new task
// Body: { "title": "My new task" }
tasksRouter.post('/', (req, res) => {
  const title = req.body?.title?.trim()
  if (!title) {
    res.status(400).json({ error: 'Title is required' })
    return
  }
  const task = createTask(title)
  res.status(201).json(task)
})

// PATCH /api/tasks/:id — update title or completed status
// Body: { "completed": true } or { "title": "Updated name" }
tasksRouter.patch('/:id', (req, res) => {
  const task = updateTask(req.params.id, req.body)
  if (!task) {
    res.status(404).json({ error: 'Task not found' })
    return
  }
  res.json(task)
})

// DELETE /api/tasks/:id — remove a task
tasksRouter.delete('/:id', (req, res) => {
  const removed = deleteTask(req.params.id)
  if (!removed) {
    res.status(404).json({ error: 'Task not found' })
    return
  }
  res.status(204).send()
})
