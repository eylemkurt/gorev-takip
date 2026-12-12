import { useState, type FormEvent } from 'react'
import type { ITaskInput } from '../interfaces/ITask'
import { PRIORITY_OPTIONS } from './priority'

interface TaskFormProps {
  initialValue?: ITaskInput
  submitLabel: string
  onSubmit: (value: ITaskInput) => void
  onCancel?: () => void
}

const EMPTY: ITaskInput = { title: '', description: '', priority: 'medium' }

/** Hem EKLE hem GÜNCELLE işleminde kullanılan ortak form */
export function TaskForm({ initialValue = EMPTY, submitLabel, onSubmit, onCancel }: TaskFormProps) {
  const [value, setValue] = useState<ITaskInput>(initialValue)
  const [error, setError] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (value.title.trim().length < 2) {
      setError('Görev başlığı en az 2 karakter olmalı.')
      return
    }
    onSubmit(value)
    setError('')
    if (!onCancel) setValue(EMPTY) // ekleme formunu sıfırla
  }

  const inputClass =
    'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200'

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <input
          type="text"
          aria-label="Görev başlığı"
          placeholder="Ne yapılması gerekiyor?"
          value={value.title}
          maxLength={80}
          onChange={(e) => setValue({ ...value, title: e.target.value })}
          className={inputClass}
        />
        {error && <p className="mt-1 text-xs text-rose-600">{error}</p>}
      </div>
      <textarea
        aria-label="Açıklama"
        placeholder="Açıklama (opsiyonel)"
        rows={2}
        value={value.description}
        maxLength={300}
        onChange={(e) => setValue({ ...value, description: e.target.value })}
        className={`${inputClass} resize-none`}
      />
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-sm text-slate-600">
          Öncelik
          <select
            value={value.priority}
            onChange={(e) => setValue({ ...value, priority: e.target.value as ITaskInput['priority'] })}
            className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm outline-none focus:border-indigo-500"
          >
            {PRIORITY_OPTIONS.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </label>
        <div className="ml-auto flex gap-2">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              İptal
            </button>
          )}
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
          >
            {submitLabel}
          </button>
        </div>
      </div>
    </form>
  )
}
