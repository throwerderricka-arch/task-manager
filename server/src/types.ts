/**
 * TypeScript "interface" = a contract describing what shape data must have.
 * This keeps our task objects consistent across the whole server.
 */
export interface Task {
  id: string
  title: string
  completed: boolean
  createdAt: string
}
