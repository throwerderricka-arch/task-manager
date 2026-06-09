import { useState } from 'react'
import type { Task } from '../types'
import './TaskItem.css'

interface TaskItemProps {
  task: Task
  onToggle: (id: string, completed: boolean) => Promise<void>
  onDelete: (id: string) => Promise<void>
}

function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  const [busy, setBusy] = useState(false)

  const handleToggle = async () => {
    setBusy(true)
    try {
      await onToggle(task.id, !task.completed)
    } finally {
      setBusy(false)
    }
  }

  const handleDelete = async () => {
    setBusy(true)
    try {
      await onDelete(task.id)
    } finally {
      setBusy(false)
    }
  }

  return (
    <li className={`task-item${task.completed ? ' task-item--done' : ''}`}>
      <label className="task-item__label">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={handleToggle}
          disabled={busy}
        />
        <span className="task-item__title">{task.title}</span>
      </label>
      <button
        type="button"
        className="task-item__delete"
        onClick={handleDelete}
        disabled={busy}
        aria-label={`Delete ${task.title}`}
      >
        ×
      </button>
    </li>
  )
}

export default TaskItem
