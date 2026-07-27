import type { TaskDto, CreateTaskPayload, UpdateTaskPayload } from '../types/task.types'
import { axiosClient } from '../api/axiosClient'

export const taskService = {
  getTasks: async (): Promise<TaskDto[]> => {
    const { data } = await axiosClient.get<TaskDto[]>('/tasks')
    return data
  },

  createTask: async (payload: CreateTaskPayload): Promise<TaskDto> => {
    const { data } = await axiosClient.post<TaskDto>('/tasks', payload)
    return data
  },

  updateTask: async (id: number, payload: UpdateTaskPayload): Promise<void> => {
    await axiosClient.put(`/tasks/${id}`, payload)
  },

  deleteTask: async (id: number): Promise<void> => {
    await axiosClient.delete(`/tasks/${id}`)
  },
}
