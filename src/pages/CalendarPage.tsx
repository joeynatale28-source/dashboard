import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { useStore } from '../state/store'
import { TODAY } from '../data/today'
import { dayType } from '../data/schedule'
import { DAYLIGHT_URL, eventsBetween } from '../data/calendar'
import { addDays, fmt, weekday } from '../lib/dates'
import { cx, Dot, Page, PageHead, Seg, useMedia } from '../components/ui/ui'
import type { CalendarEvent } from '../types'

function Chip({ e }: { e: CalendarEvent }) {
  const nav = useNavigate()
  return (
    <button className="chip-ev w-full text-left" style={{ ['--c' as string]: e.color }} onClick={() => e.to && nav(e.to)} title={e.time ? `${e.label} · ${e.time}` : e.label}>
      <span className="flex-1 leading-tight">{e.label}</span>
    </button>
  )
}

/** Phone layout: one day's events as rows. */
function DayList({ day, events }: { day: string; events: CalendarEvent[] }) {
  const nav = useNavigate()
  const dt = dayType(day)
  return (
    <section className="mt-5">
      <h2 className="t-section mb-1 px-1">
        {fmt.wmd(day)}
        {dt && <span className="t-meta ml-2 font-normal">{dt}</span>}
      </h2>
      {events.length === 0 ? (
        <p className="t-sub px-1 py-2">Nothing scheduled</p>
      ) : (
        events.map((e) => (
          <button key={e.id} onClick={() => e.to && nav(e.to)} className="flex min-h-12 w-full items-center gap-3 rounded-xl px-1 text-left">
            <Dot color={e.color} />
            <span className="flex-1 text-[15px]">{e.label}</span>
            {e.time && <span className="t-sub num">{e.time}</span>}
          </button>
        ))
      )}
    </section>
  )
}

export default function CalendarPage() {
  const { prefs } = useStore()
  const narrow = useMedia('(max-width: 639px)')
  const [view, setView] = useState<'month' | 'week'>('month')
  const [cursor, setCursor] = useState(TODAY)
  const [picked, setPicked] = useState(TODAY)
  const startDow = prefs.weekStart === 'monday' ? 1 : 0
  const weekStartOf = (d: string) => addDays(d, -((weekday(d) - startDow + 7) % 7))

  const monthStart = `${cursor.slice(0, 7)}-01`
  const days =
    view === 'month'
      ? Array.from({ length: 42 }, (_, i) => addDays(weekStartOf(monthStart), i))
      : Array.from({ length: 7 }, (_, i) => addDays(weekStartOf(cursor), i))
  const rows = view === 'month' ? (days.slice(35).some((d) => d.slice(0, 7) === monthStart.slice(0, 7)) ? 6 : 5) : 1
  const shownDays = days.slice(0, rows * 7)
  const first = shownDays[0]
  const last = shownDays[shownDays.length - 1]
  const events = useMemo(() => eventsBetween(first, last), [first, last])
  const on = (d: string) => events.filter((e) => e.date === d)

  const step = (dir: number) => {
    if (view === 'week') return setCursor(addDays(cursor, dir * 7))
    const d = new Date(`${monthStart}T12:00`)
    d.setMonth(d.getMonth() + dir)
    setCursor(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`)
  }
  const title = view === 'month' ? fmt.month(monthStart) : `${fmt.md(shownDays[0])} – ${fmt.md(shownDays[6])}`

  return (
    <Page wide>
      <PageHead
        title={title}
        actions={
          <>
            <div className="flex items-center">
              <button className="icon-btn" aria-label="Previous" onClick={() => step(-1)}><ChevronLeft size={18} strokeWidth={1.75} /></button>
              <button className="btn ghost sm" onClick={() => setCursor(TODAY)}>Today</button>
              <button className="icon-btn" aria-label="Next" onClick={() => step(1)}><ChevronRight size={18} strokeWidth={1.75} /></button>
            </div>
            <Seg label="View" value={view} onChange={setView} options={[{ value: 'month', label: 'Month' }, { value: 'week', label: 'Week' }]} />
            <a className="btn" href={DAYLIGHT_URL} target="_blank" rel="noreferrer noopener">
              Open Daylight <ArrowUpRight size={15} strokeWidth={1.75} />
            </a>
          </>
        }
      />

      {narrow ? (
        view === 'month' ? (
          <>
            <div className="grid grid-cols-7 border-t border-l border-line">
              {shownDays.slice(0, 7).map((d) => (
                <div key={`h-${d}`} className="border-r border-b border-line py-2 text-center text-[12px] font-medium tracking-[0.06em] text-ink3 uppercase">
                  {fmt.wd(d).slice(0, 2)}
                </div>
              ))}
              {shownDays.map((d) => {
                const inMonth = d.slice(0, 7) === monthStart.slice(0, 7)
                const list = on(d)
                return (
                  <button
                    key={d}
                    onClick={() => setPicked(d)}
                    aria-label={fmt.long(d)}
                    aria-pressed={picked === d}
                    className={cx('flex min-h-14 flex-col items-center gap-1 border-r border-b border-line pt-1.5 pb-2', picked === d && 'bg-[var(--sel)]')}
                  >
                    <span className={cx('num grid size-7 place-items-center rounded-full text-[13px]', d === TODAY ? 'bg-blue font-semibold text-white' : inMonth ? 'text-ink' : 'text-ink3')}>
                      {fmt.day(d)}
                    </span>
                    <span className="flex gap-[3px]">
                      {list.slice(0, 3).map((e) => <span key={e.id} className="size-[5px] rounded-full" style={{ background: e.color }} />)}
                    </span>
                  </button>
                )
              })}
            </div>
            <DayList day={picked} events={on(picked)} />
          </>
        ) : (
          <div className="space-y-2">
            {shownDays.map((d) => <DayList key={d} day={d} events={on(d)} />)}
          </div>
        )
      ) : (
      <div className="overflow-x-auto">
          <div className={cx('grid min-w-[700px] grid-cols-7 border-l border-t border-line', view === 'week' && 'min-h-[420px]')}>
            {shownDays.slice(0, 7).map((d) => (
              <div key={`h-${d}`} className="border-r border-b border-line px-2.5 py-2 text-[12px] font-medium tracking-[0.08em] text-ink3 uppercase">
                {fmt.wd(d)}
              </div>
            ))}
            {shownDays.map((d) => {
              const inMonth = view === 'week' || d.slice(0, 7) === monthStart.slice(0, 7)
              const isToday = d === TODAY
              const dt = dayType(d)
              const list = on(d)
              return (
                <div key={d} className={cx('flex flex-col gap-1 border-r border-b border-line p-1.5', view === 'month' ? 'min-h-[112px]' : 'min-h-[380px]')}>
                  <div className="flex items-center justify-between px-1">
                    <span
                      className={cx(
                        'num grid size-7 place-items-center rounded-full text-[13px]',
                        isToday ? 'bg-blue font-semibold text-white' : inMonth ? 'text-ink' : 'text-ink3',
                      )}
                    >
                      {fmt.day(d)}
                    </span>
                    {dt && inMonth && <span className="text-[12px] text-ink3">{dt}</span>}
                  </div>
                  {(view === 'week' ? list : list.slice(0, 3)).map((e) => <Chip key={e.id} e={e} />)}
                  {view === 'month' && list.length > 3 && <span className="px-1.5 text-[12px] text-ink3">{list.length - 3} more</span>}
                </div>
              )
            })}
          </div>
        </div>
      )}
      <p className="t-meta mt-4">Read-only view. Add and edit events in Daylight.</p>
    </Page>
  )
}
