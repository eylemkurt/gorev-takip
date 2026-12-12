interface StatsBarProps {
  total: number
  completed: number
}

export function StatsBar({ total, completed }: StatsBarProps) {
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100)
  const items = [
    { label: 'Toplam', value: total, color: 'text-indigo-600' },
    { label: 'Aktif', value: total - completed, color: 'text-amber-600' },
    { label: 'Tamamlanan', value: completed, color: 'text-emerald-600' },
  ]

  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="grid grid-cols-3 gap-4 text-center">
        {items.map((item) => (
          <div key={item.label}>
            <p className={`text-2xl font-bold ${item.color}`}>{item.value}</p>
            <p className="text-xs uppercase tracking-wide text-slate-500">{item.label}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200">
        <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${percent}%` }} />
      </div>
      <p className="mt-1 text-right text-xs text-slate-500">%{percent} tamamlandı</p>
    </section>
  )
}
