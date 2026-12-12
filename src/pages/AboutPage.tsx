const FEATURES = [
  { title: 'Ekle', text: 'Başlık, açıklama ve öncelik ile yeni görev oluştur.' },
  { title: 'Listele', text: 'Görevleri filtrele (Tümü / Aktif / Tamamlanan) ve ara.' },
  { title: 'Güncelle', text: 'Görevi düzenle veya tamamlandı olarak işaretle.' },
  { title: 'Sil', text: 'Onay penceresiyle görevi kalıcı olarak sil.' },
]

const STACK = ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS 4', 'LocalStorage', 'Netlify']

export function AboutPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-800">Proje Hakkında</h1>
        <p className="mt-2 text-slate-600">
          Görev Takip, Web Geliştirme (JavaScript) eğitimi kapsamında hazırlanmış bir TODO uygulamasıdır. Veriler
          tarayıcının <code className="rounded bg-slate-100 px-1">localStorage</code> alanında saklanır, bu yüzden
          herhangi bir sunucuya ihtiyaç duymadan Netlify üzerinde çalışır.
        </p>
        <p className="mt-3 text-sm text-slate-600">
          Geliştirici: <strong>Eylem Kurt</strong> ·{' '}
          <a
            href="https://github.com/eylemkurt"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-indigo-600 hover:underline"
          >
            github.com/eylemkurt
          </a>
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {FEATURES.map((f) => (
          <div key={f.title} className="rounded-2xl bg-white p-5 shadow-sm">
            <h2 className="font-semibold text-indigo-600">{f.title}</h2>
            <p className="mt-1 text-sm text-slate-600">{f.text}</p>
          </div>
        ))}
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="font-semibold text-slate-800">Kullanılan Teknolojiler</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {STACK.map((s) => (
            <span key={s} className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700">
              {s}
            </span>
          ))}
        </div>
      </section>
    </div>
  )
}
