import type { ITask } from '../interfaces/ITask'
import { TaskItem } from './TaskItem'

interface TaskListProps {
  tasks: ITask[]
  emptyText: string
  onToggle: (task: ITask) => void
  onEdit: (task: ITask) => void
  onDelete: (task: ITask) => void
}

/** LİSTELE işlemi */
export function TaskList({ tasks, emptyText, ...handlers }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="rounded-xl border-2 border-dashed border-slate-300 bg-white/60 p-10 text-center text-slate-500">
        <p className="text-4xl">📝</p>
        <p className="mt-2">{emptyText}</p>
      </div>
    )
  }

  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} {...handlers} />
      ))}
    </ul>
  )
}
