import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FileText, NotebookPen, Plus, Search, Settings, Waves, type LucideIcon } from 'lucide-react'
import { createPortal } from 'react-dom'
import { useStore } from '../../state/store'
import { NAV } from './Shell'
import { assignments, tests } from '../../data/school'
import { quizzes } from '../../data/quizzes'
import { upcomingMeets } from '../../data/swim'
import { fmt, relDay } from '../../lib/dates'
import { BrandIcon } from '../ui/BrandIcon'
import { cx } from '../ui/ui'

interface Item {
  id: string
  label: string
  hint?: string
  icon?: LucideIcon
  brand?: string
  words: string
  run: () => void
}

/** Quiet centred command palette. Filters bundled sample data on this device. */
export function Palette() {
  const { palette: open, setPalette, prefs, setSettings, setAddOpen, classOf } = useStore()
  const nav = useNavigate()
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const list = useRef<HTMLDivElement>(null)
  const close = () => setPalette(false)
  const go = (to: string) => () => {
    nav(to)
    close()
  }

  const items = useMemo<Item[]>(() => {
    const out: Item[] = NAV.map((n) => ({ id: n.to, label: n.label, icon: n.icon, words: n.label, run: go(n.to) }))
    out.push({ id: 'add', label: 'Add homework item', icon: Plus, words: 'add new homework item manual', run: () => { close(); setAddOpen(true) } })
    out.push({ id: 'settings', label: 'Settings', icon: Settings, words: 'settings preferences customize assistant muse account theme', run: () => { close(); setSettings(true) } })
    prefs.links.filter((l) => l.url).forEach((l) => out.push({ id: `l-${l.id}`, label: l.name, hint: 'Opens in a new tab', brand: l.icon, words: `${l.name} ${l.category} link`, run: () => { window.open(l.url!, '_blank', 'noopener'); close() } }))
    assignments.forEach((a) => out.push({ id: a.id, label: a.title, hint: `${classOf(a.classId).name} · due ${relDay(a.due)}`, icon: FileText, words: `${a.title} ${classOf(a.classId).name} homework`, run: go('/school') }))
    tests.forEach((t) => out.push({ id: t.id, label: t.title, hint: `${classOf(t.classId).name} · ${relDay(t.date)}`, icon: FileText, words: `${t.title} ${classOf(t.classId).name} test`, run: go('/school') }))
    upcomingMeets.forEach((m) => out.push({ id: m.id, label: m.name, hint: `${m.venue} · ${fmt.wmd(m.date)}`, icon: Waves, words: `${m.name} meet swim`, run: go('/swim') }))
    quizzes.filter((z) => z.status === 'ready').forEach((z) => out.push({ id: z.id, label: z.title, hint: z.subject, icon: NotebookPen, words: `${z.title} ${z.subject} quiz practice study`, run: go(`/study/${z.id}/take`) }))
    return out
  }, [prefs.links])

  const shown = useMemo(() => {
    const t = q.trim().toLowerCase()
    if (!t) return items.slice(0, 8)
    return items.filter((i) => t.split(/\s+/).every((w) => i.words.toLowerCase().includes(w))).slice(0, 30)
  }, [q, items])

  useEffect(() => {
    setSel(0)
  }, [q])
  useEffect(() => {
    if (open) setQ('')
  }, [open])
  useEffect(() => {
    list.current?.querySelector(`[data-i="${sel}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [sel])

  if (!open) return null
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, shown.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)) }
    else if (e.key === 'Enter') { e.preventDefault(); shown[sel]?.run() }
    else if (e.key === 'Escape') close()
  }

  return createPortal(
    <>
      <div className="scrim" onClick={close} />
      <div className="pointer-events-none fixed inset-0 z-[61] flex items-start justify-center px-4 pt-[14vh]">
        <div className="dialog pop pointer-events-auto w-full max-w-[560px] overflow-hidden" role="dialog" aria-label="Search" onKeyDown={onKey}>
          <div className="flex h-14 items-center gap-3 border-b border-line px-5">
            <Search size={18} strokeWidth={1.75} className="text-ink3" />
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search pages, homework, meets, quizzes, links"
              className="h-full flex-1 bg-transparent text-[15px] outline-none placeholder:text-ink3"
              aria-label="Search"
            />
          </div>
          <div ref={list} className="max-h-[min(56vh,420px)] overflow-y-auto p-2" role="listbox">
            {shown.length === 0 ? (
              <p className="t-sub px-3 py-8 text-center">Nothing matches “{q}”.</p>
            ) : (
              shown.map((it, i) => (
                <button
                  key={it.id}
                  data-i={i}
                  role="option"
                  aria-selected={i === sel}
                  onMouseMove={() => setSel(i)}
                  onClick={it.run}
                  className={cx('flex min-h-11 w-full items-center gap-3 rounded-[10px] px-3 py-2 text-left', i === sel && 'bg-[var(--sel)]')}
                >
                  <span className="grid w-5 place-items-center text-ink">
                    {it.brand ? <BrandIcon icon={it.brand} size={16} /> : it.icon ? <it.icon size={17} strokeWidth={1.75} /> : null}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[14.5px] leading-snug">{it.label}</span>
                    {it.hint && <span className="block text-[12.5px] text-ink3">{it.hint}</span>}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </>,
    document.body,
  )
}
