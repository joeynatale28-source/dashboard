import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowUpRight, CalendarX2, ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { Page } from '../components/layout/AppShell'
import { Button, Card, cx, EmptyState, ExternalLink, IconButton, PageHeader, Segmented, SyncLabel } from '../components/ui/primitives'
import { BrandIcon } from '../components/ui/BrandIcon'
import { useToday } from '../state/useToday'
import { usePreview } from '../state/PreviewState'
import { calendarEvents, calendarSync } from '../data/calendar'
import { meets } from '../data/swim'
import { links } from '../data/links'
import { addDays, fmt, isoDay, relativeDay, syncLabel } from '../lib/dates'
import type { CalendarEvent } from '../types'

type Cat = CalendarEvent['category']
const CAT: Record<Cat, { label: string; color: string }> = {
  school: { label: 'School', color: '#5B9BFF' },
  test: { label: 'Tests', color: '#E8A33D' },
  swim: { label: 'Swim', color: '#3CC6A8' },
  personal: { label: 'Personal', color: '#A28BFA' },
}

const allEvents: CalendarEvent[] = [
  ...calendarEvents,
  // Earlier sample meets, so December isn't empty when browsing back.
  ...meets.filter((m) => m.date >= '2026-12-01' && m.date < '2027-01-01').map<CalendarEvent>((m) => ({ id: `cal-${m.id}`, title: m.name, start: m.date, allDay: true, category: 'swim', location: m.venue, href: '/swim' })),
]

function EventChip({ e, compact }: { e: CalendarEvent; compact?: boolean }) {
  const navigate = useNavigate()
  const c = CAT[e.category]
  return (
    <button
      onClick={() => e.href && navigate(e.href)}
      className={cx('flex w-full min-w-0 items-center gap-1.5 rounded-[5px] px-1.5 text-left transition-colors hover:bg-hover', compact ? 'py-0.5 text-[11px]' : 'py-1 text-[12px]')}
      title={e.title}
    >
      <span className="h-3 w-[3px] shrink-0 rounded-full" style={{ background: c.color }} />
      {!e.allDay && <span className="shrink-0 text-faint num">{fmt.time(e.start).replace(' AM', 'a').replace(' PM', 'p')}</span>}
      <span className="truncate text-muted">{e.title}</span>
    </button>
  )
}

export default function CalendarPage() {
  const { today } = useToday()
  const { weekStart } = usePreview()
  const [view, setView] = useState<'month' | 'week'>('month')
  const [cursor, setCursor] = useState(today) // any day inside the shown month/week
  const [selected, setSelected] = useState(today)
  const [hidden, setHidden] = useState<Record<Cat, boolean>>({ school: false, test: false, swim: false, personal: false })

  const events = useMemo(() => allEvents.filter((e) => !hidden[e.category]).sort((a, b) => a.start.localeCompare(b.start)), [hidden])
  const on = (d: string) => events.filter((e) => isoDay(e.start) === d)

  const startOffset = weekStart === 'monday' ? 1 : 0
  const weekStartOf = (d: string) => addDays(d, -((new Date(d + 'T12:00:00').getDay() - startOffset + 7) % 7))
  const monthStart = cursor.slice(0, 8) + '01'
  const gridStart = weekStartOf(monthStart)
  const monthDays = Array.from({ length: 42 }, (_, i) => addDays(gridStart, i))
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStartOf(cursor), i))
  const headers = weekDays.map((d) => fmt.weekdayShort(d))

  const step = (dir: number) => {
    if (view === 'week') setCursor(addDays(cursor, dir * 7))
    else {
      const d = new Date(monthStart + 'T12:00:00')
      d.setMonth(d.getMonth() + dir)
      setCursor(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`)
    }
  }
  const title = view === 'month' ? fmt.monthYear(monthStart) : `${fmt.monthDay(weekDays[0])} – ${fmt.monthDay(weekDays[6])}`
  const daylight = { url: links.find((l) => l.id === 'l-daylight')?.url ?? '#' }

  return (
    <Page wide>
      <PageHeader
        title="Calendar"
        subtitle={<SyncLabel text={`Read-only view · ${syncLabel(calendarSync.source, calendarSync.syncedAt, '2027-01-04')}`} />}
        actions={
          <>
            <Button icon={Plus} disabled title="Add events in Daylight">New event</Button>
            <ExternalLink href={daylight.url} className="group inline-flex h-9 items-center gap-2 rounded-inner bg-fg px-3.5 text-[13px] font-semibold text-bg hover:opacity-90">
              <BrandIcon icon="daylight" size={15} variant="bare" className="!text-bg" />
              Open Daylight
              <ArrowUpRight className="size-3.5" />
            </ExternalLink>
          </>
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1">
          <IconButton icon={ChevronLeft} label="Previous" onClick={() => step(-1)} />
          <IconButton icon={ChevronRight} label="Next" onClick={() => step(1)} />
        </div>
        <h2 className="min-w-[150px] text-[15px] font-semibold">{title}</h2>
        <Button size="sm" variant="ghost" onClick={() => { setCursor(today); setSelected(today) }}>Today</Button>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap gap-1">
            {(Object.keys(CAT) as Cat[]).map((k) => (
              <button
                key={k}
                onClick={() => setHidden((h) => ({ ...h, [k]: !h[k] }))}
                aria-pressed={!hidden[k]}
                className={cx('inline-flex h-7 items-center gap-1.5 rounded-full border px-2.5 text-[11.5px] transition-colors', hidden[k] ? 'border-line text-faint' : 'border-line-strong text-muted')}
              >
                <span className="size-2 rounded-full" style={{ background: hidden[k] ? 'var(--border-strong)' : CAT[k].color }} />
                {CAT[k].label}
              </button>
            ))}
          </div>
          <Segmented label="View" value={view} onChange={setView} options={[{ value: 'month', label: 'Month' }, { value: 'week', label: 'Week' }]} />
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
        {view === 'month' ? (
          <Card className="overflow-hidden">
            <div className="grid grid-cols-7 border-b border-line">
              {headers.map((h) => (
                <div key={h} className="px-2 py-2 text-[11px] font-medium text-faint">{h}</div>
              ))}
            </div>
            <div className="grid grid-cols-7">
              {monthDays.map((d, i) => {
                const list = on(d)
                const inMonth = d.slice(0, 7) === monthStart.slice(0, 7)
                const isToday = d === today
                return (
                  <div
                    key={d}
                    onClick={() => setSelected(d)}
                    className={cx(
                      'min-h-[58px] cursor-pointer border-line p-1 transition-colors sm:min-h-[104px]',
                      i % 7 !== 6 && 'border-r',
                      i < 35 && 'border-b',
                      !inMonth && 'bg-[color-mix(in_oklab,var(--bg)_60%,transparent)]',
                      selected === d ? 'bg-raised' : 'hover:bg-hover/50',
                    )}
                  >
                    <div className="flex items-center justify-between px-1">
                      <span className={cx('inline-flex size-6 items-center justify-center rounded-full text-[12px] num', isToday ? 'bg-accent font-semibold text-[var(--accent-contrast)]' : inMonth ? 'text-muted' : 'text-faint/60')}>
                        {fmt.dayNum(d)}
                      </span>
                    </div>
                    <div className="mt-0.5 hidden space-y-px sm:block">
                      {list.slice(0, 3).map((e) => <EventChip key={e.id} e={e} compact />)}
                      {list.length > 3 && <p className="px-1.5 text-[10.5px] text-faint">+{list.length - 3} more</p>}
                    </div>
                    <div className="mt-1 flex flex-wrap justify-center gap-[3px] sm:hidden">
                      {list.slice(0, 4).map((e) => <span key={e.id} className="size-1.5 rounded-full" style={{ background: CAT[e.category].color }} />)}
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>
        ) : (
          <Card className="overflow-hidden">
            <div className="grid grid-cols-1 divide-y divide-line sm:grid-cols-7 sm:divide-x sm:divide-y-0">
              {weekDays.map((d) => {
                const list = on(d)
                const isToday = d === today
                return (
                  <div key={d} className="min-h-[90px] p-2 sm:min-h-[460px]" onClick={() => setSelected(d)}>
                    <div className="mb-2 flex items-baseline gap-1.5 px-1">
                      <span className={cx('text-[11px] font-medium uppercase', isToday ? 'text-accent' : 'text-faint')}>{fmt.weekdayShort(d)}</span>
                      <span className={cx('text-[15px] font-semibold num', isToday ? 'text-fg' : 'text-muted')}>{fmt.dayNum(d)}</span>
                    </div>
                    <div className="space-y-1">
                      {list.length === 0 ? <p className="px-1 text-[11px] text-faint">—</p> : list.map((e) => <EventChip key={e.id} e={e} />)}
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>
        )}

        <Card>
          <div className="px-pad pt-pad pb-2">
            <p className="text-[12px] font-medium text-muted">{relativeDay(selected, today)}</p>
            <p className="text-[15px] font-semibold">{fmt.long(selected)}</p>
          </div>
          {on(selected).length === 0 ? (
            <EmptyState compact icon={CalendarX2} title="Nothing on this day" />
          ) : (
            <ul className="space-y-0.5 px-2 pb-3">
              {on(selected).map((e) => (
                <li key={e.id} className="flex gap-3 rounded-inner px-2 py-2">
                  <span className="mt-1 h-8 w-[3px] shrink-0 rounded-full" style={{ background: CAT[e.category].color }} />
                  <span className="min-w-0">
                    <span className="block text-[13px] leading-snug">{e.title}</span>
                    <span className="block text-[11.5px] text-faint">
                      {e.allDay ? 'All day' : fmt.time(e.start)}
                      {e.end && !e.allDay && ` – ${fmt.time(e.end)}`}
                      {e.location && ` · ${e.location}`}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          )}
          <div className="border-t border-line px-pad py-3 text-[11.5px] text-faint">Editing happens in Daylight. This view only reads.</div>
        </Card>
      </div>
    </Page>
  )
}
