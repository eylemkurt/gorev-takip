export type PageName = 'home' | 'about'

interface HeaderProps {
  currentPage: PageName
  onNavigate: (page: PageName) => void
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const linkClass = (page: PageName) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition ${
      currentPage === page ? 'bg-white/20 text-white' : 'text-indigo-100 hover:bg-white/10'
    }`

  return (
    <header className="bg-gradient-to-r from-indigo-600 to-violet-600 shadow">
      <nav className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
        <button onClick={() => onNavigate('home')} className="flex items-center gap-2 text-white">
          <span className="text-2xl">✅</span>
          <span className="text-xl font-bold tracking-tight">Görev Takip</span>
        </button>
        <div className="flex gap-1">
          <button className={linkClass('home')} onClick={() => onNavigate('home')}>
            Görevler
          </button>
          <button className={linkClass('about')} onClick={() => onNavigate('about')}>
            Hakkında
          </button>
        </div>
      </nav>
    </header>
  )
}
