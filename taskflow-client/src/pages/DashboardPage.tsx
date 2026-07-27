import React, { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { taskService } from '../services/taskService'
import TaskForm from '../components/TaskForm'
import type { TaskDto, CreateTaskPayload, UpdateTaskPayload } from '../types/task.types'

const DashboardPage = (): React.JSX.Element => {
  const { user, logout } = useAuth()
  const [tasks, setTasks] = useState<TaskDto[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')
  const [formError, setFormError] = useState('')
  const [selectedTask, setSelectedTask] = useState<TaskDto | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)

  const loadTasks = async (): Promise<void> => {
    setError('')
    setIsLoading(true)

    try {
      const data = await taskService.getTasks()
      setTasks(data)
    } catch {
      setError('Unable to load tasks. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadTasks()
  }, [])

  const stats = useMemo(
    () => ({
      total: tasks.length,
      inProgress: tasks.filter((task) => task.status.toLowerCase().includes('progress')).length,
      completed: tasks.filter((task) => ['done', 'completed', 'complete'].some((value) => task.status.toLowerCase().includes(value))).length,
    }),
    [tasks]
  )

  const openForm = (task?: TaskDto): void => {
    setSelectedTask(task ?? null)
    setFormError('')
    setIsFormOpen(true)
  }

  const closeForm = (): void => {
    setSelectedTask(null)
    setFormError('')
    setIsFormOpen(false)
  }

  const handleSave = async (payload: CreateTaskPayload | UpdateTaskPayload): Promise<void> => {
    setFormError('')
    setIsSaving(true)

    const requestPayload = {
      ...payload,
      dueDate: payload.dueDate?.trim() ? payload.dueDate : undefined,
    }

    try {
      if (selectedTask) {
        await taskService.updateTask(selectedTask.id, requestPayload as UpdateTaskPayload)
      } else {
        const newTask = await taskService.createTask(requestPayload as CreateTaskPayload)
        setTasks((current) => [newTask, ...current])
      }
      await loadTasks()
      closeForm()
    } catch {
      setFormError('Unable to save task. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async (taskId: number): Promise<void> => {
    const confirmed = window.confirm('Delete this task?')
    if (!confirmed) return

    setFormError('')
    setIsSaving(true)

    try {
      await taskService.deleteTask(taskId)
      setTasks((current) => current.filter((task) => task.id !== taskId))
    } catch {
      setFormError('Unable to delete task. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-blue-600">TaskFlow Pro</h1>
          <p className="text-sm text-gray-500">Welcome back, {user?.fullName}</p>
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => openForm()}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
          >
            New Task
          </button>
          <button
            type="button"
            onClick={logout}
            className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
          >
            Logout
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] gap-6">
          <section>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <p className="text-sm text-gray-500 mb-1">Total Tasks</p>
                <p className="text-3xl font-bold text-gray-800">{stats.total}</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <p className="text-sm text-gray-500 mb-1">In Progress</p>
                <p className="text-3xl font-bold text-yellow-500">{stats.inProgress}</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <p className="text-sm text-gray-500 mb-1">Completed</p>
                <p className="text-3xl font-bold text-green-500">{stats.completed}</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Your tasks</h2>
                  <p className="text-sm text-gray-500">Manage tasks created by you.</p>
                </div>
              </div>

              {isLoading ? (
                <div className="py-20 text-center text-gray-500">Loading tasks…</div>
              ) : error ? (
                <div className="rounded-xl bg-red-50 border border-red-200 p-4 text-sm text-red-700">
                  {error}
                </div>
              ) : tasks.length === 0 ? (
                <div className="rounded-xl bg-yellow-50 border border-yellow-200 p-8 text-center text-sm text-yellow-700">
                  No tasks yet. Create your first task to get started.
                </div>
              ) : (
                <div className="space-y-4">
                  {tasks.map((task) => (
                    <article key={task.id} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">{task.description ?? 'No description provided.'}</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-sm">
                          <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-gray-600">
                            {task.priority}
                          </span>
                          <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-blue-700">
                            {task.status}
                          </span>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm text-gray-500">
                        <span>Created on {new Date(task.createdAt).toLocaleDateString()}</span>
                        <span>{task.dueDate ? `Due ${new Date(task.dueDate).toLocaleDateString()}` : 'No due date'}</span>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => openForm(task)}
                          className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(task.id)}
                          className="rounded-lg border border-red-200 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>

          <aside className="space-y-6">
            <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
              <div className="mb-4">
                <h2 className="text-lg font-semibold text-gray-900">{isFormOpen ? (selectedTask ? 'Edit task' : 'Create task') : 'Task quick actions'}</h2>
                <p className="text-sm text-gray-500">{isFormOpen ? 'Save a task or cancel.' : 'Open the form to add or update a task.'}</p>
              </div>

              {isFormOpen ? (
                <>
                  {formError && (
                    <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-sm text-red-700 mb-4">
                      {formError}
                    </div>
                  )}
                  <TaskForm
                    initialValues={selectedTask ?? undefined}
                    onSubmit={handleSave}
                    onCancel={closeForm}
                    isSaving={isSaving}
                    submitLabel={selectedTask ? 'Update Task' : 'Create Task'}
                  />
                </>
              ) : (
                <div className="space-y-3">
                  <p className="text-sm text-gray-600">Use the task form to keep track of work and status.</p>
                  <button
                    type="button"
                    onClick={() => openForm()}
                    className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
                  >
                    Add a task
                  </button>
                  <p className="text-sm text-gray-500">Your tasks automatically sync with the backend.</p>
                </div>
              )}
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}

export default DashboardPage
