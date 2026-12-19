import { useEffect, useRef } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { BookOpen, GraduationCap, Settings, Sun, Waves, type LucideIcon } from 'lucide-react'
import { useUI } from '../state/ui'
import { SettingsSheet } from './SettingsSheet'

const NAV: { to: string; label: string; icon: LucideIcon }[] = [
  { to: '/', label: 'Today', icon: Sun },
  { to: '/school', label: 'School', icon: GraduationCap },
  { to: '/swim', label: 'Swim', icon: Waves },
  { to: '/study', label: 'Study', icon: BookOpen },
]

/** Sidebar on desktop, bottom tabs on phones. Four places and a gear. */
export function Shell() {
  const { setSettingsOpen } = useUI()
  const { pathname } = useLocation()
  const first = useRef(true)

  useEffect(() => {
    const item = NAV.find((n) => n.to === pathname)
    document.title = `${item ? item.label : 'Not found'} · Dashboard`
    window.scrollTo(0, 0)
  }, [pathname])
  useEffect(() => {
    first.current = false
  }, [])

  return (
    <div className="app">
      <aside className="side">
        <NavLink to="/" className="wordmark">Dashboard</NavLink>
        <nav aria-label="Main">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end className={({ isActive }) => (isActive ? 'nav active' : 'nav')}>
              <n.icon size={18} className="svg" />
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="side-foot">
          <button className="icon-btn" aria-label="Settings" onClick={() => setSettingsOpen(true)}>
            <Settings size={18} className="svg" />
          </button>
        </div>
      </aside>

      <main className="main">
        <div key={pathname} className={first.current ? undefined : 'fade'}>
          <Outlet />
        </div>
      </main>

      <nav className="tabs" aria-label="Main">
        {NAV.map((n) => (
          <NavLink key={n.to} to={n.to} end className={({ isActive }) => (isActive ? 'tab active' : 'tab')}>
            <n.icon size={20} className="svg" />
            {n.label}
          </NavLink>
        ))}
        <button className="tab-gear" aria-label="Settings" onClick={() => setSettingsOpen(true)}>
          <Settings size={20} className="svg" />
        </button>
      </nav>

      <SettingsSheet />
    </div>
  )
}
