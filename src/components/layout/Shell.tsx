import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { CalendarDays, Ellipsis, GraduationCap, House, Link2, NotebookPen, Search, Settings, Waves, X, type LucideIcon } from 'lucide-react'
import { useStore } from '../../state/store'
import { profile } from '../../data/account'
import { assignments, tests } from '../../data/school'
import { quizzes } from '../../data/quizzes'
import { TODAY } from '../../data/today'
import { addDays, dayOf } from '../../lib/dates'
import { BrandIcon } from '../ui/BrandIcon'
import { cx } from '../ui/ui'
import { Palette } from './Palette'
import { SettingsDialog } from '../settings/SettingsDialog'
import { AddItemDialog } from './AddItemDialog'

interface NavDef {
  to: string
  label: string
  icon: LucideIcon
}

export const NAV: NavDef[] = [
  { to: '/', label: 'Home', icon: House },
  { to: '/school', label: 'School', icon: GraduationCap },
  { to: '/swim', label: 'Swim', icon: Waves },
  { to: '/study', label: 'Study', icon: NotebookPen },
  { to: '/calendar', label: 'Calendar', icon: CalendarDays },
  { to: '/links', label: 'Links', icon: Link2 },
]

const TITLES: Record<string, string> = { '/': 'Home', '/school': 'School', '/swim': 'Swim', '/study': 'Study', '/calendar': 'Calendar', '/links': 'Links' }

export function Mark({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden className="shrink-0 text-ink" fill="currentColor">
      <rect x="3" y="3" width="7.5" height="18" rx="2.4" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="2.4" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2.4" />
    </svg>
  )
}

export function Avatar({ size = 36 }: { size?: number }) {
  return (
    <span className="grid shrink-0 place-items-center rounded-full bg-[var(--press)] text-[14px] font-semibold text-ink2" style={{ width: size, height: size }} aria-hidden>
      {profile.initials}
    </span>
  )
}

function useCounts() {
  const { added } = useStore()
  const end = addDays(TODAY, 7)
  const open = [...assignments, ...added].filter((a) => !a.done && dayOf(a.due) >= TODAY && dayOf(a.due) < end).length
  const testToday = tests.some((t) => dayOf(t.date) === TODAY)
  return { '/school': { n: open, dot: testToday }, '/study': { n: quizzes.filter((q) => q.status === 'ready').length, dot: false } } as Record<string, { n: number; dot: boolean }>
}

function NavRow({ n, count, dot }: { n: NavDef; count?: number; dot?: boolean }) {
  return (
    <NavLink
      to={n.to}
      end={n.to === '/'}
      className={({ isActive }) =>
        cx(
          'ease flex h-11 items-center gap-3 rounded-[10px] px-3 text-[15px] transition-colors',
          isActive ? 'bg-[var(--side-sel)] font-semibold text-ink' : 'text-ink2 hover:bg-[var(--side-hover)] hover:text-ink',
        )
      }
    >
      <n.icon size={18} strokeWidth={1.75} />
      <span className="flex-1">{n.label}</span>
      {dot && <span className="dot bg-blue" style={{ width: 7, height: 7 }} aria-label="Needs attention" />}
      {count != null && count > 0 && <span className="num text-[13px] font-normal text-ink3">{count}</span>}
    </NavLink>
  )
}

function Sidebar() {
  const { prefs, setPalette, setSettings } = useStore()
  const counts = useCounts()
  const favs = prefs.links.filter((l) => l.favorite && l.url)
  return (
    <aside className="sticky top-0 hidden h-dvh w-[250px] shrink-0 flex-col border-r border-line bg-[var(--side)] md:flex">
      <div className="flex h-16 items-center gap-2.5 px-5">
        <Mark />
        <span className="text-[16px] font-extrabold tracking-[-0.02em]">Dashboard</span>
      </div>
      <div className="px-3 pb-3">
        <button onClick={() => setPalette(true)} className="ease flex h-10 w-full items-center gap-2.5 rounded-full bg-fill px-4 text-[14px] text-ink3 transition-colors hover:text-ink2">
          <Search size={16} strokeWidth={1.75} />
          <span className="flex-1 text-left">Search</span>
          <kbd className="font-sans text-[12px] text-ink3">⌘K</kbd>
        </button>
      </div>
      <nav className="flex flex-1 flex-col overflow-y-auto px-3" aria-label="Pages">
        {NAV.slice(0, 4).map((n) => (
          <NavRow key={n.to} n={n} count={counts[n.to]?.n} dot={counts[n.to]?.dot} />
        ))}
        <p className="t-label mt-5 mb-1 px-3 text-ink3">Plan</p>
        {NAV.slice(4).map((n) => (
          <NavRow key={n.to} n={n} />
        ))}
        {favs.length > 0 && (
          <>
            <p className="t-label mt-5 mb-1 px-3 text-ink3">Favorites</p>
            {favs.map((l) => (
              <a key={l.id} href={l.url!} target="_blank" rel="noreferrer noopener" className="ease flex h-11 items-center gap-3 rounded-[10px] px-3 text-[15px] text-ink2 transition-colors hover:bg-[var(--side-hover)] hover:text-ink">
                <span className="grid w-[18px] place-items-center text-ink">
                  <BrandIcon icon={l.icon} size={17} scale={l.scale} />
                </span>
                {l.name}
              </a>
            ))}
          </>
        )}
      </nav>
      <div className="flex items-center gap-3 border-t border-line px-4 py-3.5">
        <Avatar />
        <div className="min-w-0 flex-1 leading-tight">
          <p className="text-[14px] font-medium">{prefs.displayName}</p>
          <p className="text-[12.5px] text-ink3">{profile.detail}</p>
        </div>
        <button className="icon-btn" aria-label="Settings" title="Settings" onClick={() => setSettings(true)}>
          <Settings size={18} strokeWidth={1.75} />
        </button>
      </div>
    </aside>
  )
}

function BottomTabs() {
  const [more, setMore] = useState(false)
  const loc = useLocation()
  const { setSettings, setPalette } = useStore()
  useEffect(() => {
    setMore(false)
  }, [loc.pathname])
  const moreActive = ['/calendar', '/links'].includes(loc.pathname)
  const tab = 'flex h-16 flex-col items-center justify-center gap-1 text-[12px] font-medium'
  return (
    <>
      {more && (
        <>
          <div className="scrim md:hidden" onClick={() => setMore(false)} />
          <div className="pop fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom)+76px)] z-[61] rounded-2xl border border-line2 bg-panel p-2 md:hidden">
            {[...NAV.slice(4)].map((n) => (
              <NavLink key={n.to} to={n.to} className="flex h-12 items-center gap-3 rounded-[10px] px-3 text-[15px] hover:bg-[var(--hover)]">
                <n.icon size={18} strokeWidth={1.75} className="text-ink2" /> {n.label}
              </NavLink>
            ))}
            <button onClick={() => { setMore(false); setPalette(true) }} className="flex h-12 w-full items-center gap-3 rounded-[10px] px-3 text-[15px] hover:bg-[var(--hover)]">
              <Search size={18} strokeWidth={1.75} className="text-ink2" /> Search
            </button>
            <button onClick={() => { setMore(false); setSettings(true) }} className="flex h-12 w-full items-center gap-3 rounded-[10px] px-3 text-[15px] hover:bg-[var(--hover)]">
              <Settings size={18} strokeWidth={1.75} className="text-ink2" /> Settings
            </button>
          </div>
        </>
      )}
      <nav aria-label="Tabs" className={`fixed inset-x-0 bottom-0 ${more ? 'z-[62]' : 'z-50'} grid grid-cols-5 border-t border-line bg-[var(--side)] pb-[env(safe-area-inset-bottom)] md:hidden`}>
        {NAV.slice(0, 4).map((n) => (
          <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({ isActive }) => cx(tab, isActive ? 'text-ink' : 'text-ink3')}>
            <n.icon size={20} strokeWidth={1.75} />
            {n.label}
          </NavLink>
        ))}
        <button onClick={() => setMore(!more)} className={cx(tab, more || moreActive ? 'text-ink' : 'text-ink3')} aria-expanded={more}>
          {more ? <X size={20} strokeWidth={1.75} /> : <Ellipsis size={20} strokeWidth={1.75} />}
          More
        </button>
      </nav>
    </>
  )
}

export function Shell() {
  const { palette, setPalette } = useStore()
  const loc = useLocation()

  useEffect(() => {
    document.title = `${TITLES[loc.pathname] ?? 'Not found'} · Dashboard`
    window.scrollTo(0, 0)
  }, [loc.pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPalette(!palette)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [palette, setPalette])

  return (
    <div className="flex min-h-dvh bg-bg">
      <Sidebar />
      <main className="min-w-0 flex-1 pb-[calc(env(safe-area-inset-bottom)+80px)] md:pb-0">
        <div key={loc.pathname}>
          <Outlet />
        </div>
      </main>
      <BottomTabs />
      <Palette />
      <SettingsDialog />
      <AddItemDialog />
    </div>
  )
}
