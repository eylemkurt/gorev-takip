import { useCallback, useState } from 'react'
import type { ITask, ITaskInput } from '../interfaces/ITask'
import * as taskService from '../services/taskService'

/** Görev CRUD işlemlerini React state'i ile senkron tutan hook */
export function useTasks() {
  const [tasks, setTasks] = useState<ITask[]>(() => taskService.getTasks())

  const add = useCallback((input: ITaskInput) => setTasks(taskService.addTask(input)), [])

  const update = useCallback(
    (id: string, input: ITaskInput) => setTasks(taskService.updateTask(id, input)),
    [],
  )

  const toggle = useCallback(
    (task: ITask) => setTasks(taskService.updateTask(task.id, { completed: !task.completed })),
    [],
  )

  const remove = useCallback((id: string) => setTasks(taskService.deleteTask(id)), [])

  const clearCompleted = useCallback(() => setTasks(taskService.clearCompleted()), [])

  return { tasks, add, update, toggle, remove, clearCompleted }
}
