import { useEffect, useMemo, useRef, useState } from 'react'
import { Background } from './components/Background'
import { CornerBar, type CornerId, type CornerRefs } from './components/CornerBar'
import { Greeting } from './components/Greeting'
import { Today } from './components/Today'
import { Tiles } from './components/Tiles'
import { AddMenu, CalendarPopup, GearMenu, MailPopup, WafflePopup } from './components/Popups'
import { AddTileDialog } from './components/AddTileDialog'
import { Admin } from './components/Admin'
import { SettingsModal } from './components/Settings'
import { defaultPortal, defaultSettings } from './data/defaults'
import { mailMessages } from './data/mail'
import { sampleWelcome } from './data/welcome'
import { usePersisted, useNow } from './lib/hooks'
import type { PortalConfig, TileConfig } from './types'

type Overlay = CornerId | 'admin' | 'settings' | 'addTile' | null

export default function App() {
  const now = useNow()
  const [saved, setSaved] = usePersisted<PortalConfig>('portal.config.v1', defaultPortal)
  const [settings, setSettings] = usePersisted('portal.settings.v1', defaultSettings)
  const [overlay, setOverlay] = useState<Overlay>(null)
  const [draft, setDraft] = useState<PortalConfig | null>(null)
  const [customize, setCustomize] = useState(false)
  const refs: CornerRefs = { mail: useRef<HTMLButtonElement>(null), calendar: useRef<HTMLButtonElement>(null), add: useRef<HTMLButtonElement>(null), waffle: useRef<HTMLButtonElement>(null), gear: useRef<HTMLButtonElement>(null) }

  const view = draft ?? saved
  const dirty = draft !== null && JSON.stringify(draft) !== JSON.stringify(saved)
  const unread = mailMessages.filter(m => m.unread).length
  const welcome = view.welcome ?? sampleWelcome(now)

  useEffect(() => {
    const r = document.documentElement
    r.dataset.theme = settings.theme; r.dataset.accent = settings.accent ? 'on' : 'off'; r.dataset.motion = settings.reducedMotion ? 'reduced' : 'normal'
    document.title = view.portalName
  }, [settings, view.portalName])

  useEffect(() => {
    const f = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOverlay(o => (o === 'waffle' ? null : 'waffle')) } }
    window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f)
  }, [])

  const toggle = (id: CornerId) => setOverlay(o => (o === id ? null : id))
  // Edits go to the draft while Customize is open, otherwise straight to the saved portal.
  const setTiles = (tiles: TileConfig[]) => (draft ? setDraft({ ...draft, tiles }) : setSaved({ ...saved, tiles }))
  const addTile = (t: TileConfig) => setTiles([...view.tiles, t])
  const closeAdmin = () => { setDraft(null); setOverlay(null) }
  const openAdmin = () => { setDraft(saved); setOverlay('admin') }
  const bgSeason = useMemo(() => view.season, [view.season])

  return (
    <div className="relative min-h-screen">
      <Background season={bgSeason} light={settings.theme === 'light'} />
      <CornerBar wordmark={view.wordmark} unread={unread} open={overlay} refs={refs} onToggle={toggle} />
      <main className="mx-auto w-full max-w-[960px] px-4 pb-10 sm:px-8">
        <Greeting now={now} name={settings.name} welcome={welcome} />
        <Today now={now} cfg={view.today} />
        <Tiles tiles={view.tiles} now={now} customize={customize} setCustomize={setCustomize} onChange={setTiles} onAdd={() => setOverlay('addTile')} />
        <footer className="mt-20 flex items-center gap-2 text-[13px] text-ink-2">
          <span>{view.portalName}</span><span aria-hidden>·</span>
          <button className="text-btn tx !text-[13px]" onClick={openAdmin}>Customize portal</button><span aria-hidden>·</span>
          <button className="text-btn tx !text-[13px]" onClick={() => setOverlay('settings')}>Settings</button>
        </footer>
      </main>

      {overlay === 'mail' && <MailPopup anchor={refs.mail} onClose={() => setOverlay(null)} now={now} tiles={view.tiles} />}
      {overlay === 'calendar' && <CalendarPopup anchor={refs.calendar} onClose={() => setOverlay(null)} now={now} tiles={view.tiles} />}
      {overlay === 'add' && <AddMenu anchor={refs.add} onClose={() => setOverlay(null)} now={now} tiles={view.tiles} onAddTile={() => setOverlay('addTile')} />}
      {overlay === 'waffle' && <WafflePopup anchor={refs.waffle} onClose={() => setOverlay(null)} tiles={view.tiles} />}
      {overlay === 'gear' && <GearMenu anchor={refs.gear} onClose={() => setOverlay(null)} onSettings={() => setOverlay('settings')} onAdmin={openAdmin} />}
      {overlay === 'settings' && <SettingsModal settings={settings} onChange={setSettings} onClose={() => setOverlay(null)} />}
      {overlay === 'admin' && draft && (
        <Admin draft={draft} setDraft={setDraft} dirty={dirty}
          onSave={() => { setSaved(draft); setOverlay(null); setDraft(null) }}
          onUndo={() => setDraft(saved)} onReset={() => setDraft(defaultPortal)} onClose={closeAdmin}
          onAddTile={() => setOverlay('addTile')} />
      )}
      {overlay === 'addTile' && <AddTileDialog onClose={() => setOverlay(draft ? 'admin' : null)} onAdd={addTile} />}
    </div>
  )
}
