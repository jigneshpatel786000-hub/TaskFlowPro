export type TaskStatus = 'Todo' | 'In Progress' | 'Done'
export type TaskPriority = 'Low' | 'Normal' | 'High'

export interface TaskDto {
  id: number
  title: string
  description?: string
  status: TaskStatus
  priority: TaskPriority
  createdAt: string
  dueDate?: string
}

export interface CreateTaskPayload {
  title: string
  description?: string
  status: TaskStatus
  priority: TaskPriority
  dueDate?: string
}

export interface UpdateTaskPayload {
  title: string
  description?: string
  status: TaskStatus
  priority: TaskPriority
  dueDate?: string
}
