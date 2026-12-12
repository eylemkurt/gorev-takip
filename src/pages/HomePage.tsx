import { useMemo, useState } from 'react'
import type { ITask, TaskFilter } from '../interfaces/ITask'
import { useTasks } from '../hooks/useTasks'
import { TaskForm } from '../components/TaskForm'
import { TaskList } from '../components/TaskList'
import { TaskToolbar } from '../components/TaskToolbar'
import { StatsBar } from '../components/StatsBar'
import { Modal } from '../components/Modal'

export function HomePage() {
  const { tasks, add, update, toggle, remove, clearCompleted } = useTasks()
  const [filter, setFilter] = useState<TaskFilter>('all')
  const [search, setSearch] = useState('')
  const [editing, setEditing] = useState<ITask | null>(null)
  const [deleting, setDeleting] = useState<ITask | null>(null)

  const completedCount = tasks.filter((t) => t.completed).length

  const visibleTasks = useMemo(() => {
    const q = search.trim().toLocaleLowerCase('tr-TR')
    return tasks
      .filter((t) => (filter === 'active' ? !t.completed : filter === 'completed' ? t.completed : true))
      .filter(
        (t) =>
          !q ||
          t.title.toLocaleLowerCase('tr-TR').includes(q) ||
          t.description.toLocaleLowerCase('tr-TR').includes(q),
      )
  }, [tasks, filter, search])

  return (
    <div className="space-y-6">
      <StatsBar total={tasks.length} completed={completedCount} />

      {/* EKLE */}
      <section className="rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="mb-3 text-lg font-bold text-slate-800">Yeni Görev Ekle</h2>
        <TaskForm submitLabel="+ Ekle" onSubmit={add} />
      </section>

      {/* LİSTELE */}
      <section className="space-y-4">
        <TaskToolbar filter={filter} search={search} onFilterChange={setFilter} onSearchChange={setSearch} />
        <TaskList
          tasks={visibleTasks}
          emptyText={tasks.length === 0 ? 'Henüz görev yok. İlk görevini yukarıdan ekle!' : 'Bu filtreye uyan görev bulunamadı.'}
          onToggle={toggle}
          onEdit={setEditing}
          onDelete={setDeleting}
        />
        {completedCount > 0 && (
          <div className="text-right">
            <button onClick={clearCompleted} className="text-sm font-medium text-slate-500 hover:text-rose-600">
              Tamamlananları temizle ({completedCount})
            </button>
          </div>
        )}
      </section>

      {/* GÜNCELLE */}
      {editing && (
        <Modal title="Görevi Düzenle" onClose={() => setEditing(null)}>
          <TaskForm
            initialValue={{ title: editing.title, description: editing.description, priority: editing.priority }}
            submitLabel="Kaydet"
            onSubmit={(value) => {
              update(editing.id, value)
              setEditing(null)
            }}
            onCancel={() => setEditing(null)}
          />
        </Modal>
      )}

      {/* SİL */}
      {deleting && (
        <Modal title="Görevi Sil" onClose={() => setDeleting(null)}>
          <p className="text-sm text-slate-600">
            <strong className="text-slate-800">"{deleting.title}"</strong> görevini silmek istediğine emin misin? Bu
            işlem geri alınamaz.
          </p>
          <div className="mt-6 flex justify-end gap-2">
            <button
              onClick={() => setDeleting(null)}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              Vazgeç
            </button>
            <button
              onClick={() => {
                remove(deleting.id)
                setDeleting(null)
              }}
              className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
            >
              Sil
            </button>
          </div>
        </Modal>
      )}
    </div>
  )
}
