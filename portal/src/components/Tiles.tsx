import { GripVertical, Plus, X } from 'lucide-react'
import { AppIcon } from './Icon'
import { mailMessages } from '../data/mail'
import { driveFiles } from '../data/files'
import { quizzes } from '../data/homework'
import { calendarFor, dueItems, nextPracticeLabel } from '../lib/today'
import { minutesLabel, nowMinutes, stamp } from '../lib/format'
import { deep, host } from '../lib/links'
import { useReorder } from '../lib/hooks'
import type { TileConfig } from '../types'

const orderPinnedFirst = (tiles: TileConfig[]) => [...tiles.filter(t => t.pinned), ...tiles.filter(t => !t.pinned)]
export { orderPinnedFirst }

function PreviewRow({ href, left, sub, right, dot }: { href: string; left: string; sub?: string; right: string; dot?: boolean }) {
  return (
    <a href={href} className="tx relative z-10 -mx-3 flex items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-fill-s">
      <span className="mt-[9px] h-[7px] w-[7px] shrink-0 rounded-full" style={{ background: dot ? 'var(--accent)' : 'transparent' }} aria-label={dot ? 'Unread' : undefined} />
      <span className="min-w-0 flex-1">
        <span className="block text-[14px] font-medium leading-snug">{left}</span>
        {sub && <span className="mt-px block text-[13px] leading-snug text-ink-2">{sub}</span>}
      </span>
      <span className="tnum shrink-0 pt-px text-[13px] text-ink-2">{right}</span>
    </a>
  )
}

function lineFor(t: TileConfig, now: Date): string {
  switch (t.kind) {
    case 'school': { const n = dueItems(now).length; return `${n} assignments coming up` }
    case 'swim': return 'Practice Mon, Tue, Thu · 6:45 PM'
    case 'study': return `${quizzes[0].subject} · ${quizzes[0].score}`
    default: return host(t.href)
  }
}

function Body({ t, now }: { t: TileConfig; now: Date }) {
  if (!t.previewOn) return <p className="m-0 mt-6 text-[13px] leading-snug text-ink-2">{lineFor(t, now)}</p>
  if (t.kind === 'calendar') {
    const mins = nowMinutes(now)
    const up = calendarFor(now).filter(e => e.endMin > mins).slice(0, 3)
    return (
      <div className="mt-3">
        {up.length === 0 && <p className="m-0 py-2.5 text-[13px] text-ink-2">Nothing else today</p>}
        {up.map(e => <PreviewRow key={e.id} href={deep(t.href, `event/${e.id}`)} left={e.title} sub={e.place} right={minutesLabel(e.startMin)} />)}
      </div>
    )
  }
  if (t.kind === 'mail') return (
    <div className="mt-3">
      {mailMessages.slice(0, 3).map(m => <PreviewRow key={m.id} href={deep(t.href, `message/${m.id}`)} left={m.from} sub={m.subject} right={stamp(m.minutesAgo, now)} dot={m.unread} />)}
    </div>
  )
  if (t.kind === 'drive') return (
    <div className="mt-3">
      {driveFiles.slice(0, 3).map(f => <PreviewRow key={f.id} href={deep(t.href, `file/${f.id}`)} left={f.name} right={stamp(f.minutesAgo, now)} />)}
    </div>
  )
  return <p className="m-0 mt-6 text-[13px] leading-snug text-ink-2">{lineFor(t, now)}</p>
}

export function Tiles({ tiles, now, customize, setCustomize, onChange, onAdd }: {
  tiles: TileConfig[]; now: Date; customize: boolean; setCustomize: (v: boolean) => void
  onChange: (tiles: TileConfig[]) => void; onAdd: () => void
}) {
  const ordered = orderPinnedFirst(tiles)
  const move = (dragId: string, overId: string) => {
    const list = [...ordered]
    const from = list.findIndex(t => t.id === dragId), to = list.findIndex(t => t.id === overId)
    if (from < 0 || to < 0) return
    const [item] = list.splice(from, 1)
    list.splice(to, 0, { ...item, pinned: list[Math.min(to, list.length - 1)]?.pinned ?? item.pinned })
    onChange(list)
  }
  const step = (id: string, dir: -1 | 1) => {
    const i = ordered.findIndex(t => t.id === id), j = i + dir
    if (j >= 0 && j < ordered.length) move(id, ordered[j].id)
  }
  const { dragId, handle } = useReorder('data-tile-id', move, step)

  return (
    <section aria-label="Apps" className="mt-16">
      <div className="grid grid-cols-2 gap-4 [grid-auto-flow:dense] sm:gap-5 lg:grid-cols-3">
        {ordered.map(t => {
          const wide = t.previewOn
          return (
            <div key={t.id} data-tile-id={t.id}
              className={`tx press group relative flex flex-col rounded-[20px] border border-hair bg-fill-h p-5 ${wide ? 'col-span-2' : ''} ${customize ? '' : 'hover:bg-fill-s'} ${dragId === t.id ? 'opacity-60' : ''}`}
              style={{ minHeight: wide ? undefined : 132 }}>
              {!customize && <a href={t.href} className="absolute inset-0 rounded-[20px]" aria-label={`Open ${t.name}`} />}
              <div className="flex items-center gap-3">
                <span className="text-ink"><AppIcon name={t.icon} /></span>
                <h3 className="m-0 flex-1 text-[15px] font-semibold">{t.name}</h3>
                {customize && (
                  <div className="relative z-10 -my-1 -mr-2 flex items-center gap-1">
                    <button aria-label={`Move ${t.name}`} className="icon-btn tx !h-8 !w-8" {...handle(t.id)}><GripVertical size={16} strokeWidth={1.6} /></button>
                    <button aria-label={`Remove ${t.name}`} className="icon-btn tx !h-8 !w-8" onClick={() => onChange(tiles.filter(x => x.id !== t.id))}><X size={16} strokeWidth={1.8} /></button>
                  </div>
                )}
              </div>
              <div className={wide ? '' : 'mt-auto'}><Body t={t} now={now} /></div>
            </div>
          )
        })}
        {customize && (
          <button className="tx press flex min-h-[132px] flex-col items-start justify-between rounded-[20px] border border-dashed border-hair-s p-5 hover:bg-fill-h" onClick={onAdd}>
            <Plus size={22} strokeWidth={1.6} aria-hidden /><span className="text-[15px] font-semibold">Add</span>
          </button>
        )}
      </div>
      <div className="mt-5 flex h-9 items-center">
        {customize
          ? <button className="pill tx" onClick={() => setCustomize(false)}>Done</button>
          : <button className="text-btn tx" onClick={() => setCustomize(true)}>Customize</button>}
      </div>
    </section>
  )
}
