import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, BookOpen, Scan, HeartHandshake, Trophy, Bot } from 'lucide-react'

const navItems = [
  { path: '/home', label: 'Beranda', icon: Home },
  { path: '/materi', label: 'Materi', icon: BookOpen },
  { path: '/guide', label: 'Panduan AR', icon: Scan },
  { path: '/doa', label: 'Doa & Niat', icon: HeartHandshake },
  { path: '/kuis', label: 'Kuis', icon: Trophy },
]

export default function Layout({ children, maxWidth = 'max-w-5xl' }) {
  const location = useLocation()

  useEffect(() => {
    document.documentElement.classList.remove('a-fullscreen')
    document.body.classList.remove('a-fullscreen')
    document.documentElement.style.overflow = ''
    document.body.style.overflow = ''
    document.body.style.position = ''
    document.body.style.height = ''
  }, [])

  const isActive = (path) => {
    if (path === '/materi') {
      return location.pathname.startsWith('/materi')
    }
    return location.pathname === path
  }

  return (
    <div className="min-h-screen bg-white text-[#3C3C3C] flex flex-col pb-20 md:pb-0">
      {/* Desktop / Tablet Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b-2 border-[#E5E5E5]">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <Link to="/home" className="flex items-center gap-2.5 font-extrabold text-lg tracking-tight text-[#3C3C3C] whitespace-nowrap shrink-0">
            <span className="w-9 h-9 rounded-xl bg-[#58CC02] border-b-4 border-[#46A302] text-white flex items-center justify-center text-base font-black">
              IB
            </span>
            <span className="hidden sm:inline">Islamic Burial AR</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Navigasi utama">
            {navItems.map((item) => {
              const Icon = item.icon
              const active = isActive(item.path)
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#58CC02]/15 text-[#46A302] border-2 border-[#58CC02]/40'
                      : 'text-[#777777] hover:bg-[#F7F7F7] hover:text-[#3C3C3C] border-2 border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              )
            })}
            <Link
              to="/asisten"
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-colors ${
                location.pathname === '/asisten'
                  ? 'bg-[#1CB0F6]/15 text-[#1CB0F6] border-2 border-[#1CB0F6]/40'
                  : 'text-[#777777] hover:bg-[#F7F7F7] hover:text-[#3C3C3C] border-2 border-transparent'
              }`}
            >
              <Bot className="w-4 h-4" />
              <span>Asisten</span>
            </Link>
          </nav>

          <Link
            to="/asisten"
            className="md:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#F7F7F7] border-2 border-[#E5E5E5] text-[#3C3C3C]"
          >
            <Bot className="w-4 h-4 text-[#1CB0F6]" />
            <span>Asisten</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className={`flex-1 w-full ${maxWidth} mx-auto px-4 py-6 md:py-8`}>
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t-2 border-[#E5E5E5] px-2 py-1.5"
        aria-label="Navigasi bawah"
      >
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.path)
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-colors ${
                  active ? 'text-[#46A302] bg-[#58CC02]/10' : 'text-[#777777]'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
