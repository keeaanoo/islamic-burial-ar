import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, BookOpen, Scan, HeartHandshake, Trophy, Bot, ChevronDown, Menu } from 'lucide-react'

const navItems = [
  { path: '/home', label: 'Beranda', icon: Home },
  { path: '/materi', label: 'Materi', icon: BookOpen },
  { path: '/guide', label: 'Panduan AR', icon: Scan },
  { path: '/doa', label: 'Doa & Niat', icon: HeartHandshake },
  { path: '/kuis', label: 'Kuis', icon: Trophy },
]

export default function Layout({ children, maxWidth = 'max-w-5xl' }) {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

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
    <div className="min-h-screen bg-white text-[#3C3C3C] flex flex-col pb-24 md:pb-0">
      {/* Desktop / Tablet Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b-2 border-[#E5E5E5]">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <Link to="/home" className="flex items-center gap-2.5 font-extrabold text-lg tracking-tight text-[#3C3C3C] whitespace-nowrap shrink-0">
            <img
              src={`${import.meta.env.BASE_URL}logo.svg`}
              alt="Islamic Burial AR"
              className="w-9 h-9 rounded-lg object-contain"
            />
            <span className="hidden sm:inline">Islamic Burial AR</span>
          </Link>

          {/* Desktop Retractable Dropdown Menu */}
          <div className="hidden md:block relative" ref={dropdownRef}>
            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              className="btn-duo-secondary px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 cursor-pointer"
              aria-expanded={menuOpen}
              aria-haspopup="true"
            >
              <Menu className="w-4 h-4 text-[#3C3C3C]" />
              <span>Menu</span>
              <ChevronDown
                className={`w-4 h-4 text-[#777777] transition-transform duration-200 ${
                  menuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {menuOpen && (
              <div
                className="absolute right-0 mt-2 w-56 bg-white border-2 border-[#E5E5E5] rounded-2xl shadow-lg p-2 space-y-1 z-50"
                role="menu"
              >
                {navItems.map((item) => {
                  const Icon = item.icon
                  const active = isActive(item.path)
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                        active
                          ? 'bg-[#58CC02]/15 text-[#46A302]'
                          : 'text-[#3C3C3C] hover:bg-[#F7F7F7]'
                      }`}
                      role="menuitem"
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  )
                })}
                <div className="border-t border-[#E5E5E5] my-1" />
                <Link
                  to="/asisten"
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                    location.pathname === '/asisten'
                      ? 'bg-[#1CB0F6]/15 text-[#1CB0F6]'
                      : 'text-[#3C3C3C] hover:bg-[#F7F7F7]'
                  }`}
                  role="menuitem"
                >
                  <Bot className="w-4 h-4 shrink-0 text-[#1CB0F6]" />
                  <span>Asisten</span>
                </Link>
              </div>
            )}
          </div>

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
      <main className={`flex-1 w-full ${maxWidth} mx-auto px-4 py-6 md:py-8 overflow-x-hidden`}>
        {children}
      </main>

      {/* Mobile Floating Bottom Navigation */}
      <nav
        className="md:hidden fixed bottom-3 left-3 right-3 z-40 bg-white/95 backdrop-blur border-2 border-[#E5E5E5] rounded-2xl shadow-lg px-2 py-2"
        aria-label="Navigasi bawah"
      >
        <div className="flex items-center justify-around gap-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.path)
            return (
              <Link
                key={item.path}
                to={item.path}
                aria-label={item.label}
                className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-extrabold transition-all ${
                  active
                    ? 'text-[#46A302] bg-[#58CC02]/15 px-3.5'
                    : 'text-[#777777] hover:bg-[#F7F7F7]'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                {active && <span className="whitespace-nowrap">{item.label}</span>}
              </Link>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
