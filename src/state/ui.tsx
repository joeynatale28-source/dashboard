import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Homework } from '../types'
import { profile } from '../data/profile'

/**
 * Local UI state only. Nothing persists: a reload goes back to the sample data.
 */
type Theme = 'dark' | 'light'
interface UI {
  name: string
  setName: (v: string) => void
  theme: Theme
  setTheme: (v: Theme) => void
  settingsOpen: boolean
  setSettingsOpen: (v: boolean) => void
  added: Homework[]
  addHomework: (h: Homework) => void
}

const Ctx = createContext<UI | null>(null)

export function UIProvider({ children }: { children: ReactNode }) {
  const [name, setName] = useState(profile.name)
  const [theme, setTheme] = useState<Theme>('dark')
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [added, setAdded] = useState<Homework[]>([])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#121212' : '#F6F5F1')
  }, [theme])

  const value = useMemo<UI>(
    () => ({ name, setName, theme, setTheme, settingsOpen, setSettingsOpen, added, addHomework: (h) => setAdded((a) => [...a, h]) }),
    [name, theme, settingsOpen, added],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useUI(): UI {
  const v = useContext(Ctx)
  if (!v) throw new Error('useUI outside UIProvider')
  return v
}

/** The current time, refreshed every minute so the greeting follows the clock. */
export function useNow(): Date {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60_000)
    return () => clearInterval(t)
  }, [])
  return now
}
