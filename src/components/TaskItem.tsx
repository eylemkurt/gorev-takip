import type { ITask } from '../interfaces/ITask'
import { getPriority } from './priority'

interface TaskItemProps {
  task: ITask
  onToggle: (task: ITask) => void
  onEdit: (task: ITask) => void
  onDelete: (task: ITask) => void
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleString('tr-TR', { dateStyle: 'short', timeStyle: 'short' })

export function TaskItem({ task, onToggle, onEdit, onDelete }: TaskItemProps) {
  const priority = getPriority(task.priority)

  return (
    <li className="group flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task)}
        aria-label={task.completed ? 'Tamamlanmadı olarak işaretle' : 'Tamamlandı olarak işaretle'}
        className="mt-1 h-5 w-5 cursor-pointer accent-indigo-600"
      />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3
            className={`font-semibold break-words ${task.completed ? 'text-slate-400 line-through' : 'text-slate-800'}`}
          >
            {task.title}
          </h3>
          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${priority.badge}`}>
            {priority.label}
          </span>
        </div>
        {task.description && (
          <p className={`mt-1 text-sm break-words ${task.completed ? 'text-slate-400' : 'text-slate-600'}`}>
            {task.description}
          </p>
        )}
        <p className="mt-2 text-xs text-slate-400">
          Oluşturuldu: {formatDate(task.createdAt)}
          {task.updatedAt !== task.createdAt && ` · Güncellendi: ${formatDate(task.updatedAt)}`}
        </p>
      </div>
      <div className="flex shrink-0 gap-1">
        <button
          onClick={() => onEdit(task)}
          className="rounded-lg px-3 py-1.5 text-sm font-medium text-indigo-600 hover:bg-indigo-50"
        >
          Düzenle
        </button>
        <button
          onClick={() => onDelete(task)}
          className="rounded-lg px-3 py-1.5 text-sm font-medium text-rose-600 hover:bg-rose-50"
        >
          Sil
        </button>
      </div>
    </li>
  )
}
