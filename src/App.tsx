import { useState } from 'react'
import { Header, type PageName } from './components/Header'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'

const YEAR = new Date().getFullYear()

function App() {
  const [page, setPage] = useState<PageName>('home')

  return (
    <div className="flex min-h-screen flex-col">
      <Header currentPage={page} onNavigate={setPage} />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">
        {page === 'home' ? <HomePage /> : <AboutPage />}
      </main>
      <footer className="py-6 text-center text-xs text-slate-400">
        Görev Takip · {YEAR} ·{' '}
        <a href="https://github.com/eylemkurt" target="_blank" rel="noreferrer" className="hover:text-indigo-600">
          Eylem Kurt
        </a>
      </footer>
    </div>
  )
}

export default App
