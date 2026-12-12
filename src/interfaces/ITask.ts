export type TaskPriority = 'low' | 'medium' | 'high'

export type TaskFilter = 'all' | 'active' | 'completed'

export interface ITask {
  id: string
  title: string
  description: string
  priority: TaskPriority
  completed: boolean
  createdAt: string
  updatedAt: string
}

/** Yeni görev eklerken ve güncellerken formdan gelen alanlar */
export interface ITaskInput {
  title: string
  description: string
  priority: TaskPriority
}
