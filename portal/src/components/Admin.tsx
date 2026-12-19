import { useState } from 'react'
import { GripVertical, Minus, Pin, Plus, X } from 'lucide-react'
import { Modal } from './Overlay'
import { Switch } from './Switch'
import { AppIcon } from './Icon'
import { IconPicker } from './AddTileDialog'
import { seasonStyle } from './Background'
import { seasons } from '../data/seasons'
import { host, isValidUrl, normalizeUrl } from '../lib/links'
import { useReorder } from '../lib/hooks'
import { orderPinnedFirst } from './Tiles'
import type { PortalConfig, TileConfig } from '../types'

type Section = 'background' | 'tiles' | 'names' | 'today' | 'welcome'
const sections: { id: Section; label: string }[] = [
  { id: 'background', label: 'Background' }, { id: 'tiles', label: 'Tiles' }, { id: 'names', label: 'Names & logos' },
  { id: 'today', label: 'Today' }, { id: 'welcome', label: 'Welcome' },
]

function TileRow({ t, onPatch, onRemove, handle, dragging }: { t: TileConfig; onPatch: (p: Partial<TileConfig>) => void; onRemove: () => void; handle: ReturnType<ReturnType<typeof useReorder>['handle']>; dragging: boolean }) {
  const [iconsOpen, setIconsOpen] = useState(false)
  const [url, setUrl] = useState(t.href)
  const bad = url.trim() !== '' && !isValidUrl(url)
  const canPreview = t.kind === 'calendar' || t.kind === 'mail' || t.kind === 'drive' || t.kind === 'custom'
  return (
    <div data-row-id={t.id} className={`rounded-2xl border border-hair p-3 ${dragging ? 'opacity-60' : ''}`}>
      <div className="flex items-center gap-2">
        <button aria-label={`Move ${t.name}`} className="icon-btn tx !h-8 !w-8 shrink-0" {...handle}><GripVertical size={16} strokeWidth={1.6} /></button>
        <button aria-label="Change icon" aria-expanded={iconsOpen} className="icon-btn tx !h-9 !w-9 shrink-0 !text-ink" onClick={() => setIconsOpen(o => !o)}><AppIcon name={t.icon} size={20} /></button>
        <input className="input !h-9" aria-label="Tile name" value={t.name} onChange={e => onPatch({ name: e.target.value })} />
        <input className="input !h-9 hidden sm:block" aria-label="Tile address" value={url} aria-invalid={bad}
          onChange={e => { setUrl(e.target.value); if (isValidUrl(e.target.value)) onPatch({ href: normalizeUrl(e.target.value) }) }} />
        <button aria-label={`Remove ${t.name}`} className="icon-btn tx !h-8 !w-8 shrink-0" onClick={onRemove}><X size={16} strokeWidth={1.8} /></button>
      </div>
      <input className="input !h-9 mt-2 sm:hidden" aria-label="Tile address" value={url} aria-invalid={bad} onChange={e => { setUrl(e.target.value); if (isValidUrl(e.target.value)) onPatch({ href: normalizeUrl(e.target.value) }) }} />
      {bad && <p className="m-0 mt-1.5 px-1 text-[13px] text-ink-2">Enter an address like {host(t.href)}</p>}
      {iconsOpen && <div className="mt-2"><IconPicker value={t.icon} onChange={n => onPatch({ icon: n })} /></div>}
      <div className="mt-2 flex items-center gap-5 px-1 text-[13px] text-ink-2">
        <label className="flex items-center gap-2">Pinned<Switch on={t.pinned} onChange={v => onPatch({ pinned: v })} label={`Pin ${t.name}`} /></label>
        {canPreview && <label className="flex items-center gap-2">{t.kind === 'custom' ? 'Wide' : 'Preview'}<Switch on={t.previewOn} onChange={v => onPatch({ previewOn: v })} label={`Preview ${t.name}`} /></label>}
      </div>
    </div>
  )
}

export function Admin({ draft, setDraft, dirty, onSave, onUndo, onReset, onClose, onAddTile }: {
  draft: PortalConfig; setDraft: (c: PortalConfig) => void; dirty: boolean
  onSave: () => void; onUndo: () => void; onReset: () => void; onClose: () => void; onAddTile: () => void
}) {
  const [section, setSection] = useState<Section>('background')
  const patch = (p: Partial<PortalConfig>) => setDraft({ ...draft, ...p })
  const patchTile = (id: string, p: Partial<TileConfig>) => patch({ tiles: draft.tiles.map(t => (t.id === id ? { ...t, ...p } : t)) })
  const ordered = orderPinnedFirst(draft.tiles)
  const move = (a: string, b: string) => {
    const list = [...ordered]; const from = list.findIndex(t => t.id === a), to = list.findIndex(t => t.id === b)
    if (from < 0 || to < 0) return
    const [it] = list.splice(from, 1); list.splice(to, 0, { ...it, pinned: ordered[to].pinned }); patch({ tiles: list })
  }
  const step = (id: string, d: -1 | 1) => { const i = ordered.findIndex(t => t.id === id); if (ordered[i + d]) move(id, ordered[i + d].id) }
  const { dragId, handle } = useReorder('data-row-id', move, step)
  const setRows = (n: number) => patch({ today: { ...draft.today, rows: Math.min(6, Math.max(3, n)) } })
  const tg = (k: 'showToday' | 'showDue' | 'showSwim', label: string) => (
    <div className="flex items-center justify-between py-3 text-[15px]">{label}<Switch on={draft.today[k]} onChange={v => patch({ today: { ...draft.today, [k]: v } })} label={label} /></div>
  )

  return (
    <Modal onClose={onClose} label="Customize portal" width={900} height={680}>
      <div className="flex min-h-0 flex-1 flex-col sm:flex-row">
        <nav aria-label="Sections" className="flex shrink-0 gap-1 overflow-x-auto p-3 sm:w-[210px] sm:flex-col sm:p-4">
          <h2 className="m-0 hidden px-3 pb-3 pt-2 text-[20px] font-[650] sm:block">Customize</h2>
          {sections.map(s => (
            <button key={s.id} className="row-btn tx !w-auto shrink-0 !py-2 sm:!w-full" data-selected={section === s.id} aria-current={section === s.id} onClick={() => setSection(s.id)}>
              <span className={`whitespace-nowrap text-[14px] ${section === s.id ? 'font-semibold' : 'font-medium text-ink-2'}`}>{s.label}</span>
            </button>
          ))}
        </nav>
        <div key={section} className="fade-in scroll-quiet min-h-0 flex-1 overflow-y-auto px-5 pb-6 pt-2 sm:px-8 sm:pt-6">
          {section === 'background' && (
            <div>
              <h3 className="m-0 mb-1 text-[16px] font-semibold">Background</h3>
              <p className="m-0 mb-5 text-[14px] text-ink-2">The seasonal layer behind the portal.</p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Season">
                {seasons.map(s => (
                  <button key={s.id} role="radio" aria-checked={draft.season === s.id} onClick={() => patch({ season: s.id })} className="tx press text-left">
                    <span className="block h-[84px] rounded-2xl border" style={{ ...seasonStyle(s.id, 0.4), borderColor: draft.season === s.id ? 'var(--accent)' : 'var(--hair)', borderWidth: draft.season === s.id ? 2 : 1 }} />
                    <span className={`mt-2 block text-[14px] ${draft.season === s.id ? 'font-semibold' : 'text-ink-2'}`}>{s.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          {section === 'tiles' && (
            <div>
              <div className="mb-4 flex items-center justify-between"><h3 className="m-0 text-[16px] font-semibold">Tiles</h3>
                <button className="pill pill-quiet tx !h-8" onClick={onAddTile}><Plus size={15} strokeWidth={1.8} aria-hidden />Add tile</button></div>
              <div className="flex flex-col gap-2.5">
                {ordered.map(t => <TileRow key={t.id} t={t} onPatch={p => patchTile(t.id, p)} onRemove={() => patch({ tiles: draft.tiles.filter(x => x.id !== t.id) })} handle={handle(t.id)} dragging={dragId === t.id} />)}
              </div>
            </div>
          )}
          {section === 'names' && (
            <div className="flex flex-col gap-5">
              <h3 className="m-0 text-[16px] font-semibold">Names & logos</h3>
              <label className="flex flex-col gap-1.5 text-[13px] text-ink-2">Portal name<input className="input" value={draft.portalName} onChange={e => patch({ portalName: e.target.value })} /></label>
              <label className="flex flex-col gap-1.5 text-[13px] text-ink-2">Wordmark<input className="input" value={draft.wordmark} onChange={e => patch({ wordmark: e.target.value })} /></label>
              <div className="flex flex-col gap-2">
                <span className="text-[13px] text-ink-2">App names</span>
                {draft.tiles.map(t => (
                  <label key={t.id} className="flex items-center gap-3"><span className="text-ink-2"><AppIcon name={t.icon} size={20} /></span>
                    <input className="input !h-9" aria-label={`${t.appName} display name`} value={t.name} onChange={e => patchTile(t.id, { name: e.target.value })} />
                    <span className="hidden w-[130px] shrink-0 text-[13px] text-ink-2 sm:block">{t.appName}</span></label>
                ))}
              </div>
            </div>
          )}
          {section === 'today' && (
            <div>
              <h3 className="m-0 mb-2 text-[16px] font-semibold">Today</h3>
              <div className="[&>*+*]:border-t [&>*+*]:border-hair">{tg('showToday', 'Today')}{tg('showDue', 'Due soon')}{tg('showSwim', 'Swim')}
                <div className="flex items-center justify-between py-3 text-[15px]">Rows per group
                  <span className="flex items-center gap-1">
                    <button className="icon-btn tx !h-8 !w-8" aria-label="Fewer rows" onClick={() => setRows(draft.today.rows - 1)}><Minus size={16} strokeWidth={1.8} /></button>
                    <span className="tnum w-6 text-center">{draft.today.rows}</span>
                    <button className="icon-btn tx !h-8 !w-8" aria-label="More rows" onClick={() => setRows(draft.today.rows + 1)}><Plus size={16} strokeWidth={1.8} /></button>
                  </span></div></div>
            </div>
          )}
          {section === 'welcome' && (
            <div className="flex h-full flex-col">
              <h3 className="m-0 mb-1 text-[16px] font-semibold">Muse welcome message</h3>
              <p className="m-0 mb-4 text-[14px] text-ink-2">This is Muse’s slot under the greeting. Two or three plain sentences.</p>
              <textarea className="input min-h-[160px] flex-1 sm:flex-none" rows={6} aria-label="Muse welcome message" value={draft.welcome ?? ''} placeholder="Muse’s message for today" onChange={e => patch({ welcome: e.target.value })} />
            </div>
          )}
        </div>
      </div>
      <div className="flex shrink-0 items-center justify-between gap-3 px-5 py-4 sm:px-8">
        <div className="flex items-center gap-4">
          <button className="text-btn tx" onClick={onReset}>Reset to defaults</button>
          {dirty && <button className="text-btn tx" onClick={onUndo}>Undo changes</button>}
        </div>
        <button className="pill tx" onClick={onSave} disabled={!dirty}>Save changes</button>
      </div>
    </Modal>
  )
}
