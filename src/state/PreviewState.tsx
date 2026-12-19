import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Assignment, HomeSection, Link, SiteConfig } from '../types'
import { siteConfig as defaultSite } from '../data/site'
import { links as defaultLinks } from '../data/links'
import { profile } from '../data/account'

/**
 * Local, in-memory UI state shared across pages so Admin/Settings previews
 * show up in the app shell. Nothing here persists or leaves the browser tab:
 * a reload resets everything to the sample data. The logic pass replaces the
 * initial values with real data and adds saving.
 */
interface PreviewState {
  site: SiteConfig
  setSite: (patch: Partial<SiteConfig>) => void
  setSections: (sections: HomeSection[]) => void
  links: Link[]
  setLinks: (links: Link[]) => void
  theme: 'dark' | 'light'
  setTheme: (t: 'dark' | 'light') => void
  density: 'comfortable' | 'compact'
  setDensity: (d: 'comfortable' | 'compact') => void
  weekStart: 'sunday' | 'monday'
  setWeekStart: (w: 'sunday' | 'monday') => void
  displayName: string
  setDisplayName: (n: string) => void
  /** Preview the Home test strip on a test day vs a normal day. */
  testDay: boolean
  setTestDay: (v: boolean) => void
  sidebarCollapsed: boolean
  setSidebarCollapsed: (v: boolean) => void
  paletteOpen: boolean
  setPaletteOpen: (v: boolean) => void
  quickAddOpen: boolean
  setQuickAddOpen: (v: boolean) => void
  /** Manual items added through Quick add during this visit (memory only). */
  addedAssignments: Assignment[]
  addAssignment: (a: Assignment) => void
}

const Ctx = createContext<PreviewState | null>(null)

export function PreviewStateProvider({ children }: { children: ReactNode }) {
  const [site, setSiteState] = useState<SiteConfig>(defaultSite)
  const [links, setLinks] = useState<Link[]>(defaultLinks)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [density, setDensity] = useState<'comfortable' | 'compact'>('comfortable')
  const [weekStart, setWeekStart] = useState<'sunday' | 'monday'>('monday')
  const [displayName, setDisplayName] = useState(profile.displayName)
  const [testDay, setTestDay] = useState(true)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [quickAddOpen, setQuickAddOpen] = useState(false)
  const [addedAssignments, setAdded] = useState<Assignment[]>([])

  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--accent', site.accent)
    root.style.setProperty('--radius', `${site.radius}px`)
    root.style.setProperty('--accent-contrast', isLight(site.accent) ? '#000000' : '#ffffff')
    root.dataset.theme = theme
    root.dataset.density = density
    document.title = site.siteName || 'Home'
  }, [site.accent, site.radius, site.siteName, theme, density])

  const value = useMemo<PreviewState>(
    () => ({
      site,
      setSite: (patch) => setSiteState((s) => ({ ...s, ...patch })),
      setSections: (homeSections) => setSiteState((s) => ({ ...s, homeSections })),
      links,
      setLinks,
      theme,
      setTheme,
      density,
      setDensity,
      weekStart,
      setWeekStart,
      displayName,
      setDisplayName,
      testDay,
      setTestDay,
      sidebarCollapsed,
      setSidebarCollapsed,
      paletteOpen,
      setPaletteOpen,
      quickAddOpen,
      setQuickAddOpen,
      addedAssignments,
      addAssignment: (a) => setAdded((xs) => [...xs, a]),
    }),
    [site, links, theme, density, weekStart, displayName, testDay, sidebarCollapsed, paletteOpen, quickAddOpen, addedAssignments],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function usePreview(): PreviewState {
  const v = useContext(Ctx)
  if (!v) throw new Error('usePreview must be used inside PreviewStateProvider')
  return v
}

export function isLight(hex: string): boolean {
  const h = hex.replace('#', '')
  if (h.length !== 6) return false
  const r = parseInt(h.slice(0, 2), 16)
  const g = parseInt(h.slice(2, 4), 16)
  const b = parseInt(h.slice(4, 6), 16)
  return 0.299 * r + 0.587 * g + 0.114 * b > 170
}
