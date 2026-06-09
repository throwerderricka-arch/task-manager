import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import type { Task } from '../types.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_FILE = path.join(__dirname, 'tasks.json')

const DEFAULT_TASKS: Task[] = [
  {
    id: '1',
    title: 'Learn how REST APIs work',
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Build the React frontend',
    completed: false,
    createdAt: new Date().toISOString(),
  },
]

/**
 * JSON file persistence — tasks survive server restarts.
 * Why a file instead of a database? Simple, no setup, good for learning.
 * Production apps often use PostgreSQL or MongoDB at scale.
 */
function loadFromDisk(): Task[] {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      fs.writeFileSync(DATA_FILE, JSON.stringify(DEFAULT_TASKS, null, 2))
      return [...DEFAULT_TASKS]
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf-8')
    return JSON.parse(raw) as Task[]
  } catch {
    return [...DEFAULT_TASKS]
  }
}

function saveToDisk(tasks: Task[]): void {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2))
}

let tasks: Task[] = loadFromDisk()

export function getAllTasks(): Task[] {
  return tasks
}

export function getTaskById(id: string): Task | undefined {
  return tasks.find((task) => task.id === id)
}

export function createTask(title: string): Task {
  const task: Task = {
    id: crypto.randomUUID(),
    title,
    completed: false,
    createdAt: new Date().toISOString(),
  }
  tasks.push(task)
  saveToDisk(tasks)
  return task
}

export function updateTask(
  id: string,
  updates: Partial<Pick<Task, 'title' | 'completed'>>,
): Task | undefined {
  const index = tasks.findIndex((task) => task.id === id)
  if (index === -1) return undefined

  tasks[index] = { ...tasks[index], ...updates }
  saveToDisk(tasks)
  return tasks[index]
}

export function deleteTask(id: string): boolean {
  const before = tasks.length
  tasks = tasks.filter((task) => task.id !== id)
  if (tasks.length < before) {
    saveToDisk(tasks)
    return true
  }
  return false
}
