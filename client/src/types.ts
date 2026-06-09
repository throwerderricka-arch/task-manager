/** Matches the Task type on the server — frontend and backend speak the same language */
export interface Task {
  id: string
  title: string
  completed: boolean
  createdAt: string
}
