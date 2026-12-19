import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Assignment, ClassInfo, HomeBlock, Link } from '../types'
import { links as seedLinks } from '../data/links'
import { classes as seedClasses } from '../data/classes'
import { profile } from '../data/account'
import { welcome } from '../data/muse'

/**
 * In-memory UI state. Nothing persists: a reload resets to the sample data.
 * The logic pass swaps the initial values for loaded data and adds saving.
 */
export interface Prefs {
  displayName: string
  weekStart: 'sunday' | 'monday'
  theme: 'dark' | 'light' | 'system'
  links: Link[]
  homeBlocks: Record<HomeBlock, boolean>
  classes: ClassInfo[]
  welcome: string
}

interface Store {
  prefs: Prefs
  savePrefs: (p: Prefs) => void
  added: Assignment[]
  addItem: (a: Assignment) => void
  palette: boolean
  setPalette: (v: boolean) => void
  settings: boolean
  setSettings: (v: boolean) => void
  addOpen: boolean
  setAddOpen: (v: boolean) => void
  classOf: (id: string) => ClassInfo
}

const initial: Prefs = {
  displayName: profile.name,
  weekStart: 'sunday',
  theme: 'dark',
  links: seedLinks,
  homeBlocks: { today: true, due: true, meet: true, favorites: true },
  classes: seedClasses,
  welcome: welcome.body,
}

const Ctx = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [prefs, savePrefs] = useState<Prefs>(initial)
  const [added, setAdded] = useState<Assignment[]>([])
  const [palette, setPalette] = useState(false)
  const [settings, setSettings] = useState(false)
  const [addOpen, setAddOpen] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    const apply = () => {
      const dark = prefs.theme === 'dark' || (prefs.theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)
      root.dataset.theme = dark ? 'dark' : 'light'
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#121212' : '#F6F5F1')
    }
    apply()
    if (prefs.theme !== 'system') return
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [prefs.theme])

  const value = useMemo<Store>(
    () => ({
      prefs,
      savePrefs,
      added,
      addItem: (a) => setAdded((x) => [...x, a]),
      palette,
      setPalette,
      settings,
      setSettings,
      addOpen,
      setAddOpen,
      classOf: (id) => prefs.classes.find((c) => c.id === id) ?? prefs.classes[prefs.classes.length - 1],
    }),
    [prefs, added, palette, settings, addOpen],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useStore(): Store {
  const s = useContext(Ctx)
  if (!s) throw new Error('useStore outside StoreProvider')
  return s
}
