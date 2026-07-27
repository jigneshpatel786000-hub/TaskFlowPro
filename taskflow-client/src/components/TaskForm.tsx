import React from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import Input from './ui/Input'
import Button from './ui/Button'
import type { CreateTaskPayload, UpdateTaskPayload } from '../types/task.types'

const taskSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  status: z.enum(['Todo', 'In Progress', 'Done'], 'Status is required'),
  priority: z.enum(['Low', 'Normal', 'High'], 'Priority is required'),
  dueDate: z.string().optional(),
})

type TaskFormData = z.infer<typeof taskSchema>

interface TaskFormProps {
  initialValues?: Partial<TaskFormData>
  onSubmit: (payload: CreateTaskPayload | UpdateTaskPayload) => Promise<void>
  onCancel?: () => void
  isSaving?: boolean
  submitLabel: string
}

const TaskForm = ({
  initialValues,
  onSubmit,
  onCancel,
  isSaving = false,
  submitLabel,
}: TaskFormProps): React.JSX.Element => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: initialValues?.title ?? '',
      description: initialValues?.description ?? '',
      status: initialValues?.status ?? 'Todo',
      priority: initialValues?.priority ?? 'Normal',
      dueDate: initialValues?.dueDate ?? '',
    },
  })

  const statusOptions = [
    { value: 'Todo', label: 'Todo' },
    { value: 'In Progress', label: 'In Progress' },
    { value: 'Done', label: 'Done' },
  ]

  const priorityOptions = [
    { value: 'Low', label: 'Low' },
    { value: 'Normal', label: 'Normal' },
    { value: 'High', label: 'High' },
  ]

  return (
    <form onSubmit={handleSubmit(onSubmit as any)} className="space-y-4">
      <Input
        label="Title"
        placeholder="Task title"
        {...register('title')}
        error={errors.title?.message}
      />

      <Input
        label="Description"
        placeholder="Describe the task"
        {...register('description')}
        error={errors.description?.message}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="status" className="text-sm font-medium text-gray-700">
            Status
          </label>
          <select
            id="status"
            className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
              errors.status ? 'border-red-400 bg-red-50 focus:ring-red-400' : 'border-gray-300 bg-white'
            }`}
            {...register('status')}
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.status?.message && (
            <p className="text-xs text-red-500 mt-0.5">{errors.status?.message}</p>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="priority" className="text-sm font-medium text-gray-700">
            Priority
          </label>
          <select
            id="priority"
            className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
              errors.priority ? 'border-red-400 bg-red-50 focus:ring-red-400' : 'border-gray-300 bg-white'
            }`}
            {...register('priority')}
          >
            {priorityOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.priority?.message && (
            <p className="text-xs text-red-500 mt-0.5">{errors.priority?.message}</p>
          )}
        </div>
      </div>

      <Input
        label="Due Date"
        type="date"
        {...register('dueDate')}
        error={errors.dueDate?.message}
      />

      <div className="flex flex-wrap gap-3 items-center">
        <Button type="submit" isLoading={isSaving} loadingText="Saving...">
          {submitLabel}
        </Button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="text-sm text-gray-600 hover:text-gray-900"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

export default TaskForm
