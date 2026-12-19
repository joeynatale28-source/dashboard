import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowUpRight, CalendarClock, CornerDownLeft, FileText, NotebookPen, Plus, Search, Waves, type LucideIcon } from 'lucide-react'
import { usePreview } from '../../state/PreviewState'
import { navItems } from './nav'
import { assignments, tests } from '../../data/school'
import { meets } from '../../data/swim'
import { quizzes } from '../../data/quizzes'
import { classById } from '../../data/classes'
import { fmt } from '../../lib/dates'
import { BrandIcon } from '../ui/BrandIcon'
import { cx } from '../ui/primitives'

interface Item {
  id: string
  group: 'Pages' | 'Actions' | 'Links' | 'Homework' | 'Tests' | 'Meets' | 'Quizzes'
  label: string
  hint?: string
  icon?: LucideIcon
  brand?: string
  keywords: string
  run: () => void
}

/** Local filtering over the bundled sample data. No backend search. */
export function CommandPalette() {
  const { paletteOpen: open, setPaletteOpen, links, setQuickAddOpen } = usePreview()
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  const close = () => setPaletteOpen(false)
  const go = (to: string) => () => {
    navigate(to)
    close()
  }

  const items = useMemo<Item[]>(() => {
    const out: Item[] = []
    navItems.forEach((n) => out.push({ id: `p-${n.to}`, group: 'Pages', label: n.label, icon: n.icon, keywords: n.label, run: go(n.to) }))
    out.push({
      id: 'a-add', group: 'Actions', label: 'Add homework item', icon: Plus, keywords: 'add new manual homework quick',
      run: () => { close(); setQuickAddOpen(true) },
    })
    out.push({ id: 'a-cal', group: 'Actions', label: 'Open Daylight', icon: ArrowUpRight, keywords: 'calendar daylight', run: () => { window.open(links.find((l) => l.icon === 'daylight')?.url ?? '#', '_blank', 'noopener'); close() } })
    links.forEach((l) =>
      out.push({
        id: `l-${l.id}`, group: 'Links', label: l.title, hint: l.url ? l.category : 'Coming soon', brand: l.icon,
        keywords: `${l.title} ${l.category} ${l.description ?? ''}`,
        run: () => {
          if (l.url) window.open(l.url, '_blank', 'noopener')
          else navigate('/links')
          close()
        },
      }),
    )
    assignments.forEach((a) => {
      const c = classById(a.classId)
      out.push({ id: `h-${a.id}`, group: 'Homework', label: a.title, hint: `${c.name} · ${fmt.medium(a.due)}`, icon: FileText, keywords: `${a.title} ${c.name}`, run: go(`/school#${a.id}`) })
    })
    tests.forEach((t) => {
      const c = classById(t.classId)
      out.push({ id: `t-${t.id}`, group: 'Tests', label: t.title, hint: `${c.name} · ${fmt.medium(t.date)}`, icon: CalendarClock, keywords: `${t.title} ${c.name} test`, run: go(`/school#${t.id}`) })
    })
    meets.forEach((m) =>
      out.push({ id: `m-${m.id}`, group: 'Meets', label: m.name, hint: `${m.venue} · ${fmt.monthDayYear(m.date)}`, icon: Waves, keywords: `${m.name} ${m.venue} meet swim`, run: go(`/swim#${m.id}`) }),
    )
    quizzes
      .filter((z) => z.status === 'published')
      .forEach((z) => out.push({ id: `z-${z.id}`, group: 'Quizzes', label: z.title, hint: z.subject, icon: NotebookPen, keywords: `${z.title} ${z.subject} quiz practice`, run: go(`/study/${z.id}/take`) }))
    return out
  }, [links])

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase()
    if (!term) return items.filter((i) => i.group === 'Pages' || i.group === 'Actions' || (i.group === 'Links' && links.find((l) => `l-${l.id}` === i.id)?.favorite))
    const words = term.split(/\s+/)
    return items.filter((i) => words.every((w) => i.keywords.toLowerCase().includes(w) || i.label.toLowerCase().includes(w))).slice(0, 40)
  }, [q, items, links])

  useEffect(() => {
    setActive(0)
  }, [q])
  useEffect(() => {
    if (open) {
      setQ('')
      setTimeout(() => inputRef.current?.focus(), 0)
    }
  }, [open])
  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-idx="${active}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [active])

  if (!open) return null

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((a) => Math.min(a + 1, filtered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => Math.max(a - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      filtered[active]?.run()
    } else if (e.key === 'Escape') {
      close()
    }
  }

  let lastGroup = ''
  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center px-3 pt-[12vh]" role="dialog" aria-modal="true" aria-label="Command palette">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]" onClick={close} />
      <div className="fade-in relative w-full max-w-xl overflow-hidden rounded-card border border-line-strong bg-surface shadow-2xl" onKeyDown={onKey}>
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search className="size-4 text-faint" />
          <input
            ref={inputRef}
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search pages, links, homework, meets, quizzes…"
            className="h-12 flex-1 bg-transparent text-[14px] outline-none placeholder:text-faint"
            role="combobox"
            aria-expanded="true"
            aria-controls="cmdk-list"
            aria-activedescendant={filtered[active] ? `cmdk-${filtered[active].id}` : undefined}
          />
          <kbd className="rounded border border-line-strong px-1.5 py-0.5 font-mono text-[10px] text-faint">esc</kbd>
        </div>
        <div ref={listRef} id="cmdk-list" role="listbox" className="max-h-[min(60vh,420px)] overflow-y-auto p-1.5">
          {filtered.length === 0 && (
            <div className="px-4 py-10 text-center">
              <p className="text-[13px] font-medium">No matches for “{q}”</p>
              <p className="mt-1 text-[12px] text-muted">Try a class name, a meet, or a link.</p>
            </div>
          )}
          {filtered.map((item, idx) => {
            const header = item.group !== lastGroup ? item.group : null
            lastGroup = item.group
            return (
              <div key={item.id}>
                {header && <div className="px-2.5 pt-2.5 pb-1 text-[11px] font-medium text-faint">{header}</div>}
                <button
                  id={`cmdk-${item.id}`}
                  data-idx={idx}
                  role="option"
                  aria-selected={idx === active}
                  onMouseMove={() => setActive(idx)}
                  onClick={item.run}
                  className={cx(
                    'flex w-full items-center gap-3 rounded-inner px-2.5 py-2 text-left',
                    idx === active ? 'bg-raised text-fg' : 'text-muted',
                  )}
                >
                  {item.brand ? (
                    <BrandIcon icon={item.brand} size={16} variant="bare" />
                  ) : item.icon ? (
                    <item.icon className="size-4 shrink-0" />
                  ) : null}
                  <span className="min-w-0 flex-1">
                    <span className={cx('block truncate text-[13px]', idx === active && 'text-fg')}>{item.label}</span>
                    {item.hint && <span className="block truncate text-[11px] text-faint">{item.hint}</span>}
                  </span>
                  {idx === active && <CornerDownLeft className="size-3.5 text-faint" />}
                </button>
              </div>
            )
          })}
        </div>
        <div className="flex items-center gap-4 border-t border-line px-4 py-2 text-[11px] text-faint">
          <span><kbd className="font-mono">↑↓</kbd> move</span>
          <span><kbd className="font-mono">↵</kbd> open</span>
          <span className="ml-auto">Searches sample data on this device</span>
        </div>
      </div>
    </div>
  )
}
