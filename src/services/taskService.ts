import type { ITask, ITaskInput } from '../interfaces/ITask'

const STORAGE_KEY = 'gorev-takip:tasks'

const createId = (): string =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`

/** LISTELE: LocalStorage'daki tüm görevleri okur */
export function getTasks(): ITask[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as ITask[]) : []
  } catch {
    return []
  }
}

function saveTasks(tasks: ITask[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

/** EKLE: Yeni görev oluşturur */
export function addTask(input: ITaskInput): ITask[] {
  const now = new Date().toISOString()
  const task: ITask = {
    id: createId(),
    title: input.title.trim(),
    description: input.description.trim(),
    priority: input.priority,
    completed: false,
    createdAt: now,
    updatedAt: now,
  }
  const tasks = [task, ...getTasks()]
  saveTasks(tasks)
  return tasks
}

/** GÜNCELLE: Var olan görevin alanlarını değiştirir */
export function updateTask(id: string, changes: Partial<Omit<ITask, 'id' | 'createdAt'>>): ITask[] {
  const tasks = getTasks().map((task) =>
    task.id === id ? { ...task, ...changes, updatedAt: new Date().toISOString() } : task,
  )
  saveTasks(tasks)
  return tasks
}

/** SİL: Görevi listeden kaldırır */
export function deleteTask(id: string): ITask[] {
  const tasks = getTasks().filter((task) => task.id !== id)
  saveTasks(tasks)
  return tasks
}

/** Tamamlanan tüm görevleri siler */
export function clearCompleted(): ITask[] {
  const tasks = getTasks().filter((task) => !task.completed)
  saveTasks(tasks)
  return tasks
}
