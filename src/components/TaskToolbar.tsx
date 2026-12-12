import type { TaskFilter } from '../interfaces/ITask'

interface TaskToolbarProps {
  filter: TaskFilter
  search: string
  onFilterChange: (filter: TaskFilter) => void
  onSearchChange: (search: string) => void
}

const FILTERS: { value: TaskFilter; label: string }[] = [
  { value: 'all', label: 'Tümü' },
  { value: 'active', label: 'Aktif' },
  { value: 'completed', label: 'Tamamlanan' },
]

export function TaskToolbar({ filter, search, onFilterChange, onSearchChange }: TaskToolbarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="inline-flex rounded-lg bg-slate-200 p-1">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
              filter === f.value ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-800'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <input
        type="search"
        placeholder="🔍 Görev ara..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 sm:w-64"
      />
    </div>
  )
}
