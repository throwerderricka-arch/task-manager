import type { Task } from '../types'

/**
 * API layer = all HTTP calls in one place.
 * Why separate this from components? Components handle UI;
 * this file handles talking to the server. Easier to test and maintain.
 */
const BASE = '/api/tasks'

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }))
    throw new Error(error.error ?? 'Request failed')
  }
  return response.json() as Promise<T>
}

export async function fetchTasks(): Promise<Task[]> {
  const response = await fetch(BASE)
  return handleResponse<Task[]>(response)
}

export async function createTask(title: string): Promise<Task> {
  const response = await fetch(BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  })
  return handleResponse<Task>(response)
}

export async function toggleTask(id: string, completed: boolean): Promise<Task> {
  const response = await fetch(`${BASE}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed }),
  })
  return handleResponse<Task>(response)
}

export async function deleteTask(id: string): Promise<void> {
  const response = await fetch(`${BASE}/${id}`, { method: 'DELETE' })
  if (!response.ok) {
    throw new Error('Failed to delete task')
  }
}
