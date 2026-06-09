import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Task } from './types'
import * as taskApi from './api/tasks'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import TaskFilter, { type Filter } from './components/TaskFilter'
import './App.css'

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [filter, setFilter] = useState<Filter>('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadTasks = useCallback(async () => {
    try {
      setError(null)
      const data = await taskApi.fetchTasks()
      setTasks(data)
    } catch {
      setError('Could not load tasks. Is the server running on port 3001?')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadTasks()
  }, [loadTasks])

  const handleAdd = async (title: string) => {
    try {
      setError(null)
      const newTask = await taskApi.createTask(title)
      setTasks((prev) => [...prev, newTask])
    } catch {
      setError('Failed to add task.')
    }
  }

  const handleToggle = async (id: string, completed: boolean) => {
    try {
      setError(null)
      const updated = await taskApi.toggleTask(id, completed)
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)))
    } catch {
      setError('Failed to update task.')
    }
  }

  const handleDelete = async (id: string) => {
    try {
      setError(null)
      await taskApi.deleteTask(id)
      setTasks((prev) => prev.filter((t) => t.id !== id))
    } catch {
      setError('Failed to delete task.')
    }
  }

  const counts = useMemo(
    () => ({
      all: tasks.length,
      active: tasks.filter((t) => !t.completed).length,
      completed: tasks.filter((t) => t.completed).length,
    }),
    [tasks],
  )

  const filteredTasks = useMemo(() => {
    if (filter === 'active') return tasks.filter((t) => !t.completed)
    if (filter === 'completed') return tasks.filter((t) => t.completed)
    return tasks
  }, [tasks, filter])

  return (
    <div className="app">
      <header className="app__header">
        <p className="app__label">Full-Stack Project</p>
        <h1 className="app__title">Task Manager</h1>
        <p className="app__subtitle">
          React + Express REST API — tasks persist to disk and sync in real time.
        </p>
      </header>

      <main className="app__main">
        <TaskForm onAdd={handleAdd} />

        {error && <p className="app__error">{error}</p>}

        {loading ? (
          <p className="app__status">Loading tasks...</p>
        ) : (
          <>
            <TaskFilter filter={filter} onChange={setFilter} counts={counts} />
            <p className="app__stats">
              {counts.completed} of {counts.all} completed
            </p>
            <TaskList
              tasks={filteredTasks}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          </>
        )}
      </main>
    </div>
  )
}

export default App
