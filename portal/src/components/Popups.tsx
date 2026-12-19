import type React from 'react'
import { useMemo, useRef, useState, type RefObject } from 'react'
import { ChevronLeft, FileImage, FileSpreadsheet, FileText, Folder, Mail, Calendar as CalIcon, Paperclip, Presentation, Search, SquarePen, Upload, X, FilePlus2, LayoutGrid, Sliders } from 'lucide-react'
import { Popover } from './Overlay'
import { AppIcon } from './Icon'
import { mailMessages } from '../data/mail'
import { driveFiles, driveFolders } from '../data/files'
import { calendarFor } from '../lib/today'
import { deep, host } from '../lib/links'
import { longDate, minutesLabel, nowMinutes, stamp } from '../lib/format'
import { orderPinnedFirst } from './Tiles'
import type { DriveFile, TileConfig } from '../types'

const base = (tiles: TileConfig[], kind: TileConfig['kind'], fallback: string) => tiles.find(t => t.kind === kind)?.href ?? fallback
type A = RefObject<HTMLElement | null>

export function MailPopup({ anchor, onClose, now, tiles }: { anchor: A; onClose: () => void; now: Date; tiles: TileConfig[] }) {
  const href = base(tiles, 'mail', 'https://mail.joeynatale.com')
  const unread = mailMessages.filter(m => m.unread).length
  return (
    <Popover anchor={anchor} width={380} onClose={onClose} label="Mail">
      <div className="px-5 pb-2 pt-5">
        <h2 className="m-0 flex items-baseline gap-2 text-[16px] font-semibold">Mail {unread > 0 && <span className="text-[14px] font-semibold text-accent">{unread} unread</span>}</h2>
      </div>
      <ul className="m-0 list-none px-2 pb-1">
        {mailMessages.slice(0, 5).map(m => (
          <li key={m.id}>
            <a href={deep(href, `message/${m.id}`)} className="row-btn tx !items-start !gap-3 !px-3 !py-3">
              <span className="mt-[9px] h-[7px] w-[7px] shrink-0 rounded-full" style={{ background: m.unread ? 'var(--accent)' : 'transparent' }} />
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-3">
                  <span className={`text-[14px] ${m.unread ? 'font-semibold' : 'font-medium'}`}>{m.from}</span>
                  <span className="tnum shrink-0 text-[13px] text-ink-2">{stamp(m.minutesAgo, now)}</span>
                </span>
                <span className="block text-[14px] leading-snug">{m.subject}</span>
                <span className="mt-0.5 block text-[13px] leading-snug text-ink-2">{m.preview}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="px-5 pb-5 pt-2"><a className="link" href={href}>Open Mail →</a></div>
    </Popover>
  )
}

export function CalendarPopup({ anchor, onClose, now, tiles }: { anchor: A; onClose: () => void; now: Date; tiles: TileConfig[] }) {
  const href = base(tiles, 'calendar', 'https://calendar.joeynatale.com')
  const events = calendarFor(now)
  const mins = nowMinutes(now)
  const nowIdx = events.findIndex(e => e.startMin > mins) // "now" line sits before this event
  const line = <li aria-label="Now" className="relative mx-3 my-1 h-px bg-accent"><span className="absolute -left-1 -top-[3px] h-[7px] w-[7px] rounded-full bg-accent" /></li>
  return (
    <Popover anchor={anchor} width={380} onClose={onClose} label="Today">
      <div className="px-5 pb-2 pt-5"><h2 className="m-0 text-[16px] font-semibold">{longDate(now)}</h2></div>
      <ul className="m-0 list-none px-2 pb-1">
        {events.map((e, i) => (
          <li key={e.id} className="list-none">
            {i === nowIdx && <ul className="m-0 list-none p-0">{line}</ul>}
            <a href={deep(href, `event/${e.id}`)} className="row-btn tx !items-start !justify-between !px-3 !py-3">
              <span className="min-w-0">
                <span className={`block text-[14px] font-medium ${e.endMin <= mins ? 'text-ink-2' : ''}`}>{e.title}</span>
                {e.place && <span className="block text-[13px] text-ink-2">{e.place}</span>}
              </span>
              <span className="tnum shrink-0 text-[13px] text-ink-2">{minutesLabel(e.startMin)}</span>
            </a>
          </li>
        ))}
        {nowIdx === -1 && <ul className="m-0 list-none p-0">{line}</ul>}
      </ul>
      <div className="px-5 pb-5 pt-2"><a className="link" href={href}>Open Calendar →</a></div>
    </Popover>
  )
}

const fileIcon = (t: DriveFile['type']) => ({ doc: FileText, pdf: FileText, sheet: FileSpreadsheet, slides: Presentation, image: FileImage }[t])

function AttachView({ now, onBack, drive }: { now: Date; onBack: () => void; drive: string }) {
  const [q, setQ] = useState('')
  const [picked, setPicked] = useState<{ id: string; name: string }[]>([])
  const fileInput = useRef<HTMLInputElement>(null)
  const files = useMemo(() => driveFiles.filter(f => f.name.toLowerCase().includes(q.toLowerCase())), [q])
  const folders = useMemo(() => driveFolders.filter(f => f.name.toLowerCase().includes(q.toLowerCase())), [q])
  const toggle = (id: string, name: string) => setPicked(p => (p.some(x => x.id === id) ? p.filter(x => x.id !== id) : [...p, { id, name }]))
  return (
    <div className="px-3 pb-4 pt-3">
      <div className="flex items-center justify-between px-2 pb-2">
        <button className="text-btn tx flex items-center gap-1" onClick={onBack}><ChevronLeft size={16} strokeWidth={1.8} aria-hidden />Back</button>
        <button className="pill pill-quiet tx !h-8" onClick={() => fileInput.current?.click()}><Upload size={15} strokeWidth={1.8} aria-hidden />Upload</button>
        <input ref={fileInput} type="file" multiple hidden onChange={e => { const fl = Array.from(e.target.files ?? []); setPicked(p => [...p, ...fl.map(f => ({ id: `up-${f.name}-${f.size}`, name: f.name }))]); e.target.value = '' }} />
      </div>
      <label className="relative mx-2 block">
        <Search size={16} strokeWidth={1.8} className="pointer-events-none absolute left-3 top-3 text-ink-2" aria-hidden />
        <input className="input !pl-9" placeholder="Search Shelf" value={q} onChange={e => setQ(e.target.value)} autoFocus />
      </label>
      {picked.length > 0 && (
        <div className="mx-2 mt-3 flex flex-wrap gap-2">
          {picked.map(p => (
            <span key={p.id} className="flex items-center gap-1.5 rounded-full bg-fill-s py-1 pl-3 pr-1.5 text-[13px]">
              <Paperclip size={13} strokeWidth={1.8} aria-hidden />{p.name}
              <button aria-label={`Remove ${p.name}`} className="icon-btn tx !h-6 !w-6" onClick={() => setPicked(x => x.filter(y => y.id !== p.id))}><X size={13} strokeWidth={2} /></button>
            </span>
          ))}
        </div>
      )}
      {folders.length > 0 && (
        <ul className="m-0 mt-3 list-none p-0">
          {folders.map(f => (
            <li key={f.id}><a href={deep(drive, `folder/${f.id}`)} className="row-btn tx !py-2">
              <Folder size={18} strokeWidth={1.6} fill={`hsl(${f.hue} 32% 62% / .22)`} stroke={`hsl(${f.hue} 32% 68%)`} aria-hidden />
              <span className="text-[14px] font-medium">{f.name}</span></a></li>
          ))}
        </ul>
      )}
      <ul className="m-0 mt-1 list-none p-0">
        {files.map(f => {
          const I = fileIcon(f.type); const on = picked.some(p => p.id === f.id)
          return (
            <li key={f.id}>
              <button className="row-btn tx !py-2" data-selected={on} aria-pressed={on} onClick={() => toggle(f.id, f.name)}>
                <I size={18} strokeWidth={1.6} className="text-ink-2" aria-hidden />
                <span className="min-w-0 flex-1 text-[14px]">{f.name}</span>
                <span className="shrink-0 text-[13px] text-ink-2">{stamp(f.minutesAgo, now)}</span>
              </button>
            </li>
          )
        })}
        {files.length === 0 && folders.length === 0 && <li className="px-3 py-3 text-[14px] text-ink-2">Nothing in Shelf matches “{q}”</li>}
      </ul>
    </div>
  )
}

export function AddMenu({ anchor, onClose, now, tiles, onAddTile }: { anchor: A; onClose: () => void; now: Date; tiles: TileConfig[]; onAddTile: () => void }) {
  const [view, setView] = useState<'menu' | 'doc' | 'attach'>('menu')
  const mail = base(tiles, 'mail', 'https://mail.joeynatale.com'), cal = base(tiles, 'calendar', 'https://calendar.joeynatale.com'), drive = base(tiles, 'drive', 'https://drive.joeynatale.com')
  const item = (icon: React.ReactElement, label: string, hint: string, props: { href?: string; onClick?: () => void }) => {
    const inner = <>{icon}<span className="flex-1 text-[14px] font-medium">{label}</span><span className="text-[13px] text-ink-2">{hint}</span></>
    return props.href
      ? <a href={props.href} className="row-btn tx !py-2.5">{inner}</a>
      : <button className="row-btn tx !py-2.5" onClick={props.onClick}>{inner}</button>
  }
  const ic = { size: 18, strokeWidth: 1.6, 'aria-hidden': true } as const
  return (
    <Popover anchor={anchor} width={view === 'attach' ? 400 : 340} onClose={onClose} label="Create">
      {view === 'menu' && (
        <div className="p-2">
          {item(<SquarePen {...ic} />, 'New email', host(mail), { href: deep(mail, 'compose') })}
          {item(<CalIcon {...ic} />, 'New event', host(cal), { href: deep(cal, 'new') })}
          {item(<FilePlus2 {...ic} />, 'New document', host(drive), { onClick: () => setView('doc') })}
          {item(<Upload {...ic} />, 'Upload to Shelf', host(drive), { onClick: () => setView('attach') })}
          {item(<LayoutGrid {...ic} />, 'Add tile', 'joeynatale.com', { onClick: () => { onClose(); onAddTile() } })}
        </div>
      )}
      {view === 'doc' && (
        <div className="p-2">
          <button className="text-btn tx mb-1 ml-2 mt-1 flex items-center gap-1" onClick={() => setView('menu')}><ChevronLeft size={16} strokeWidth={1.8} aria-hidden />Back</button>
          {item(<FileText {...ic} />, 'Document', 'Saved to Shelf', { href: deep(drive, 'new?type=document') })}
          {item(<Presentation {...ic} />, 'Slides', 'Saved to Shelf', { href: deep(drive, 'new?type=slides') })}
          {item(<FileSpreadsheet {...ic} />, 'Sheet', 'Saved to Shelf', { href: deep(drive, 'new?type=sheet') })}
        </div>
      )}
      {view === 'attach' && <AttachView now={now} onBack={() => setView('menu')} drive={drive} />}
    </Popover>
  )
}

export function WafflePopup({ anchor, onClose, tiles }: { anchor: A; onClose: () => void; tiles: TileConfig[] }) {
  const [q, setQ] = useState('')
  const list = orderPinnedFirst(tiles).filter(t => `${t.name} ${t.appName} ${host(t.href)}`.toLowerCase().includes(q.trim().toLowerCase()))
  return (
    <Popover anchor={anchor} width={360} onClose={onClose} label="All apps">
      <form className="p-3 pb-2" onSubmit={e => { e.preventDefault(); if (list[0]) window.location.href = list[0].href }}>
        <label className="relative block">
          <Search size={16} strokeWidth={1.8} className="pointer-events-none absolute left-3 top-3 text-ink-2" aria-hidden />
          <input className="input !pl-9" placeholder="Search apps" value={q} onChange={e => setQ(e.target.value)} autoFocus />
        </label>
      </form>
      <div className="grid grid-cols-3 gap-1 p-2 pt-1">
        {list.map(t => (
          <a key={t.id} href={t.href} className="tx press flex flex-col items-center gap-2 rounded-2xl px-2 py-4 hover:bg-fill-h">
            <AppIcon name={t.icon} size={24} /><span className="text-[13px] font-medium">{t.name}</span>
          </a>
        ))}
        {list.length === 0 && <p className="col-span-3 m-0 px-3 py-4 text-[14px] text-ink-2">No apps match “{q}”</p>}
      </div>
    </Popover>
  )
}

export function GearMenu({ anchor, onClose, onSettings, onAdmin }: { anchor: A; onClose: () => void; onSettings: () => void; onAdmin: () => void }) {
  return (
    <Popover anchor={anchor} width={260} onClose={onClose} label="Portal menu">
      <div className="p-2">
        <button className="row-btn tx !py-2.5" onClick={() => { onClose(); onSettings() }}><Sliders size={18} strokeWidth={1.6} aria-hidden /><span className="text-[14px] font-medium">Settings</span></button>
        <button className="row-btn tx !py-2.5" onClick={() => { onClose(); onAdmin() }}><LayoutGrid size={18} strokeWidth={1.6} aria-hidden /><span className="text-[14px] font-medium">Customize portal</span></button>
      </div>
    </Popover>
  )
}
export { Mail }
