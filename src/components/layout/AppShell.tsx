import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { Command, Ellipsis, PanelLeftClose, PanelLeftOpen, Plus, Search, X } from 'lucide-react'
import { navItems, phoneTabs } from './nav'
import { usePreview } from '../../state/PreviewState'
import { profile } from '../../data/account'
import { cx, IconButton } from '../ui/primitives'
import { CommandPalette } from './CommandPalette'
import { QuickAddModal } from '../school/QuickAddModal'

export function SiteMark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden className="shrink-0">
      <rect x="2" y="2" width="8.5" height="20" rx="2.6" fill="var(--text)" />
      <rect x="13.5" y="2" width="8.5" height="8.5" rx="2.6" fill="var(--accent)" />
      <rect x="13.5" y="13.5" width="8.5" height="8.5" rx="2.6" fill="var(--text)" />
    </svg>
  )
}

function Avatar({ size = 28 }: { size?: number }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full border border-line-strong bg-raised text-[11px] font-semibold text-muted"
      style={{ width: size, height: size }}
      aria-hidden
    >
      {profile.initials}
    </span>
  )
}

function Sidebar() {
  const { site, sidebarCollapsed: collapsed, setSidebarCollapsed, setPaletteOpen, setQuickAddOpen, displayName } = usePreview()
  const main = navItems.filter((n) => n.group === 'main')
  const manage = navItems.filter((n) => n.group === 'manage')

  const item = (n: (typeof navItems)[number]) => (
    <NavLink
      key={n.to}
      to={n.to}
      end={n.to === '/'}
      title={collapsed ? n.label : undefined}
      className={({ isActive }) =>
        cx(
          'group flex h-9 items-center gap-3 rounded-inner px-2.5 text-[13px] font-medium transition-colors',
          isActive ? 'bg-raised text-fg ring-1 ring-line' : 'text-muted hover:bg-hover hover:text-fg',
          collapsed ? 'justify-center px-0' : 'max-lg:justify-center max-lg:px-0',
        )
      }
    >
      {({ isActive }) => (
        <>
          <n.icon className={cx('size-[17px] shrink-0', isActive && 'text-accent')} strokeWidth={isActive ? 2.2 : 1.8} />
          {!collapsed && <span className="truncate max-lg:hidden">{n.label}</span>}
        </>
      )}
    </NavLink>
  )

  return (
    <aside
      className={cx(
        'sticky top-0 hidden h-dvh shrink-0 flex-col border-r border-line bg-bg md:flex',
        'transition-[width] duration-200',
        collapsed ? 'w-[60px]' : 'w-[60px] lg:w-[232px]',
      )}
    >
      <div className={cx('flex h-14 items-center gap-2.5 px-4', collapsed ? 'justify-center px-0' : 'max-lg:justify-center max-lg:px-0')}>
        <SiteMark />
        {!collapsed && <span className="hidden truncate text-[14px] font-semibold tracking-tight lg:inline">{site.siteName}</span>}
      </div>

      <div className={cx('px-3 pb-2', collapsed ? 'px-2' : 'max-lg:px-2')}>
        <button
          onClick={() => setPaletteOpen(true)}
          className={cx(
            'flex h-9 w-full items-center gap-2 rounded-inner border border-line bg-surface px-2.5 text-[13px] text-faint transition-colors hover:border-line-strong hover:text-muted',
            collapsed ? 'justify-center px-0' : 'max-lg:justify-center max-lg:px-0',
          )}
          aria-label="Search"
        >
          <Search className="size-4 shrink-0" />
          {!collapsed && (
            <span className="hidden flex-1 items-center lg:flex">
              Search
              <kbd className="ml-auto inline-flex items-center gap-0.5 rounded border border-line-strong px-1 font-mono text-[10px] text-faint">
                <Command className="size-2.5" />K
              </kbd>
            </span>
          )}
        </button>
      </div>

      <nav className={cx('flex flex-1 flex-col gap-0.5 overflow-y-auto px-3 py-2', collapsed ? 'px-2' : 'max-lg:px-2')} aria-label="Main">
        {main.map(item)}
        <div className="my-3 h-px bg-line" />
        {manage.map(item)}
        <button
          onClick={() => setQuickAddOpen(true)}
          title={collapsed ? 'Quick add' : undefined}
          className={cx(
            'mt-3 flex h-9 items-center gap-3 rounded-inner px-2.5 text-[13px] font-medium text-muted transition-colors hover:bg-hover hover:text-fg',
            collapsed ? 'justify-center px-0' : 'max-lg:justify-center max-lg:px-0',
          )}
        >
          <Plus className="size-[17px] shrink-0" />
          {!collapsed && <span className="hidden lg:inline">Quick add</span>}
        </button>
      </nav>

      <div className={cx('flex items-center gap-2.5 border-t border-line p-3', collapsed ? 'flex-col px-2' : 'max-lg:flex-col max-lg:px-2')}>
        <NavLink to="/settings" className="flex min-w-0 flex-1 items-center gap-2.5 rounded-inner max-lg:flex-none" title="Profile">
          <Avatar />
          {!collapsed && (
            <span className="hidden min-w-0 lg:block">
              <span className="block truncate text-[13px] font-medium">{displayName || profile.displayName}</span>
              <span className="block truncate text-[11px] text-faint">{profile.grade} · Rapids</span>
            </span>
          )}
        </NavLink>
        <IconButton
          icon={collapsed ? PanelLeftOpen : PanelLeftClose}
          label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          onClick={() => setSidebarCollapsed(!collapsed)}
          className="hidden lg:inline-flex"
        />
      </div>
    </aside>
  )
}

function BottomTabs() {
  const [more, setMore] = useState(false)
  const loc = useLocation()
  useEffect(() => {
    setMore(false)
  }, [loc.pathname])
  const tabs = navItems.filter((n) => phoneTabs.includes(n.to))
  const rest = navItems.filter((n) => !phoneTabs.includes(n.to))
  const moreActive = rest.some((n) => loc.pathname.startsWith(n.to))
  const { setQuickAddOpen, setPaletteOpen } = usePreview()

  return (
    <>
      {more && (
        <div className="fixed inset-0 z-40 md:hidden" role="dialog" aria-label="More">
          <div className="absolute inset-0 bg-black/70" onClick={() => setMore(false)} />
          <div className="fade-in absolute inset-x-0 bottom-0 rounded-t-card border-t border-line-strong bg-surface px-3 pt-3 pb-[calc(env(safe-area-inset-bottom)+5rem)]">
            <div className="mb-2 flex items-center px-2">
              <span className="text-[12px] font-medium text-muted">More</span>
              <IconButton icon={X} label="Close" className="ml-auto" onClick={() => setMore(false)} />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {rest.map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  className={({ isActive }) =>
                    cx(
                      'flex flex-col items-center gap-1.5 rounded-inner border border-line py-4 text-[12px] font-medium',
                      isActive ? 'bg-raised text-fg' : 'text-muted',
                    )
                  }
                >
                  <n.icon className="size-5" />
                  {n.label}
                </NavLink>
              ))}
              <button onClick={() => { setMore(false); setPaletteOpen(true) }} className="flex flex-col items-center gap-1.5 rounded-inner border border-line py-4 text-[12px] font-medium text-muted">
                <Search className="size-5" />
                Search
              </button>
              <button onClick={() => { setMore(false); setQuickAddOpen(true) }} className="flex flex-col items-center gap-1.5 rounded-inner border border-line py-4 text-[12px] font-medium text-muted">
                <Plus className="size-5" />
                Quick add
              </button>
            </div>
          </div>
        </div>
      )}
      <nav
        aria-label="Tabs"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-line bg-bg/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      >
        {tabs.map((n) => (
          <NavLink
            key={n.to}
            to={n.to}
            end={n.to === '/'}
            className={({ isActive }) =>
              cx('flex h-16 flex-col items-center justify-center gap-1 text-[10.5px] font-medium', isActive ? 'text-fg' : 'text-faint')
            }
          >
            {({ isActive }) => (
              <>
                <n.icon className={cx('size-5', isActive && 'text-accent')} strokeWidth={isActive ? 2.2 : 1.8} />
                {n.label}
              </>
            )}
          </NavLink>
        ))}
        <button
          onClick={() => setMore((m) => !m)}
          className={cx('flex h-16 flex-col items-center justify-center gap-1 text-[10.5px] font-medium', more || moreActive ? 'text-fg' : 'text-faint')}
          aria-expanded={more}
        >
          <Ellipsis className={cx('size-5', moreActive && 'text-accent')} />
          More
        </button>
      </nav>
    </>
  )
}

export function AppShell() {
  const { setPaletteOpen, paletteOpen } = usePreview()
  const loc = useLocation()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen(!paletteOpen)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [paletteOpen, setPaletteOpen])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [loc.pathname])

  return (
    <div className="flex min-h-dvh bg-bg">
      <Sidebar />
      <main className="min-w-0 flex-1 pb-[calc(env(safe-area-inset-bottom)+5.5rem)] md:pb-0">
        <Outlet />
      </main>
      <BottomTabs />
      <CommandPalette />
      <QuickAddModal />
    </div>
  )
}

/** Standard page width + padding. */
export function Page({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  return <div className={cx('mx-auto w-full px-4 pt-5 pb-10 sm:px-6 md:pt-8 lg:px-8', wide ? 'max-w-[1440px]' : 'max-w-[1120px]')}>{children}</div>
}
