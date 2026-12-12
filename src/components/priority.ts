import type { TaskPriority } from '../interfaces/ITask'

export const PRIORITY_OPTIONS: { value: TaskPriority; label: string; badge: string }[] = [
  { value: 'low', label: 'Düşük', badge: 'bg-emerald-100 text-emerald-700' },
  { value: 'medium', label: 'Orta', badge: 'bg-amber-100 text-amber-700' },
  { value: 'high', label: 'Yüksek', badge: 'bg-rose-100 text-rose-700' },
]

export const getPriority = (value: TaskPriority) =>
  PRIORITY_OPTIONS.find((p) => p.value === value) ?? PRIORITY_OPTIONS[1]
