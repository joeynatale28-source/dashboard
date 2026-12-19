import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDownRight, BookOpenCheck, CalendarCheck2, Clock, MapPin, Waves } from 'lucide-react'
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useToday } from '../../state/useToday'
import { usePreview } from '../../state/PreviewState'
import { schoolBlocks, practiceFor, todayExtras } from '../../data/schedule'
import { assignments, tests, schoolSync } from '../../data/school'
import { classById } from '../../data/classes'
import { bestTimes, meets, results, swimSync } from '../../data/swim'
import { calendarSync } from '../../data/calendar'
import { dayRotation } from '../../data/today'
import { addDays, daysBetween, fmt, isoDay, relativeDay, syncLabel } from '../../lib/dates'
import { formatDrop, formatSwimTime } from '../../lib/swim'
import { BrandIcon } from '../ui/BrandIcon'
import { Badge, Card, CardHeader, Checkbox, ClassDot, cx, EmptyState, ExternalLink } from '../ui/primitives'
import type { ScheduleBlock } from '../../types'

/* --------------------------------- Today --------------------------------- */

export function TodayCard() {
  const { today, dayType, nowTime } = useToday()
  const blocks: ScheduleBlock[] = [
    ...todayExtras.filter((x) => x.id !== 'x-bag' || practiceFor(today)),
    ...(dayType ? schoolBlocks(dayType) : []),
    ...(practiceFor(today) ? [practiceFor(today)!] : []),
  ].sort((a, b) => a.start.localeCompare(b.start))
  const nextIdx = blocks.findIndex((b) => b.start >= nowTime)

  return (
    <Card to="/calendar" label="Today">
      <CardHeader title="Today" to="/calendar" sync={syncLabel(calendarSync.source, calendarSync.syncedAt, '2027-01-04')} />
      {blocks.length === 0 ? (
        <EmptyState compact icon={CalendarCheck2} title="Nothing scheduled" body="No classes or practice today." />
      ) : (
        <ol className="relative px-pad pb-pad">
          <span aria-hidden className="absolute top-2 bottom-5 left-[calc(var(--pad)+3.25rem)] w-px bg-line" />
          {blocks.map((b, i) => {
            const c = b.classId ? classById(b.classId) : null
            const isNext = i === nextIdx
            const quiet = b.kind === 'other' || b.kind === 'lunch'
            return (
              <li key={b.id} className="relative flex items-start gap-3 py-[5px]">
                <span className={cx('w-11 shrink-0 pt-px text-right text-[11.5px] num', isNext ? 'text-fg' : 'text-faint')}>
                  {fmt.clock(b.start)}
                </span>
                <span
                  className={cx(
                    'relative z-10 mt-[5px] size-[9px] shrink-0 rounded-full ring-[3px] ring-surface',
                    isNext && 'outline-2 outline-offset-1 outline-accent',
                  )}
                  style={{ background: c ? c.color : b.kind === 'practice' ? 'var(--text)' : 'var(--border-strong)' }}
                />
                <span className="min-w-0 flex-1">
                  <span className={cx('flex items-center gap-1.5 text-[13px] leading-tight', quiet ? 'text-muted' : 'text-fg')}>
                    {b.kind === 'practice' && <Waves className="size-3.5 text-muted" />}
                    <span>{c ? c.name : b.label}</span>
                  </span>
                  {(c || b.location) && (
                    <span className="block text-[11.5px] text-faint">
                      {c ? `Rm ${c.room} · ${fmt.clock(b.start)}–${fmt.clock(b.end)}` : `${b.location} · until ${fmt.clockAmPm(b.end)}`}
                    </span>
                  )}
                </span>
                {isNext && <span className="pt-px text-[10.5px] font-medium text-accent">Next</span>}
              </li>
            )
          })}
        </ol>
      )}
    </Card>
  )
}

/* ------------------------------- Favorites ------------------------------- */

export function FavoritesCard() {
  const { links } = usePreview()
  const favs = links.filter((l) => l.favorite)
  return (
    <Card to="/links" label="Favorites">
      <CardHeader title="Favorites" to="/links" />
      {favs.length === 0 ? (
        <EmptyState compact icon={BookOpenCheck} title="No favorites yet" body="Star a link on the Links page to pin it here." />
      ) : (
        <div className="grid grid-cols-4 gap-1 px-2 pb-3 @md:grid-cols-6 @4xl:grid-cols-3">
          {favs.map((l) =>
            l.url ? (
              <ExternalLink key={l.id} href={l.url} className="group flex flex-col items-center gap-1.5 rounded-inner px-1 py-2.5 transition-colors hover:bg-hover">
                <BrandIcon icon={l.icon} scale={l.iconScale} size={22} />
                <span className="max-w-full truncate text-[11px] text-muted group-hover:text-fg">{l.title}</span>
              </ExternalLink>
            ) : null,
          )}
        </div>
      )}
    </Card>
  )
}

/* ---------------------------------- Week --------------------------------- */

export function WeekCard() {
  const { today } = useToday()
  const { weekStart, addedAssignments } = usePreview()
  const all = [...assignments, ...addedAssignments]
  const monday = addDays(today, -((new Date(today + 'T12:00:00').getDay() + 6) % 7))
  const start = weekStart === 'monday' ? monday : addDays(monday, -1)
  const days = Array.from({ length: 7 }, (_, i) => addDays(start, i))
  const [selected, setSelected] = useState(today)

  const info = (d: string) => ({
    hw: all.filter((a) => isoDay(a.due) === d && !a.completed).length,
    test: tests.filter((t) => isoDay(t.date) === d),
    meet: meets.find((m) => m.date === d || m.endDate === d),
    practice: practiceFor(d),
    rotation: dayRotation[d],
  })
  const sel = info(selected)

  return (
    <Card to="/calendar" label="This week">
      <CardHeader title="This week" to="/calendar" sync={syncLabel(schoolSync.source, schoolSync.syncedAt, '2027-01-04')} />
      <div className="grid grid-cols-7 gap-1 px-2.5">
        {days.map((d) => {
          const x = info(d)
          const isToday = d === today
          const isSel = d === selected
          return (
            <button
              key={d}
              onClick={() => setSelected(d)}
              aria-pressed={isSel}
              aria-label={`${fmt.long(d)}: ${x.hw} due${x.test.length ? `, ${x.test.length} test` : ''}`}
              className={cx(
                'flex flex-col items-center gap-1 rounded-inner py-2 transition-colors',
                isSel ? 'bg-raised ring-1 ring-line-strong' : 'hover:bg-hover',
              )}
            >
              <span className={cx('text-[10.5px] font-medium uppercase', isToday ? 'text-accent' : 'text-faint')}>{fmt.weekdayShort(d)}</span>
              <span className={cx('text-[15px] font-semibold num', isToday ? 'text-fg' : 'text-muted')}>{fmt.dayNum(d)}</span>
              <span className="flex h-2 items-center gap-[3px]">
                {Array.from({ length: Math.min(x.hw, 4) }).map((_, i) => (
                  <span key={i} className="size-1 rounded-full bg-muted" />
                ))}
                {x.test.length > 0 && <span className="size-1.5 rounded-full bg-accent" />}
                {(x.meet || x.practice) && <span className="size-1 rounded-full bg-fg" />}
              </span>
              <span className="h-3 text-[9.5px] text-faint num">{x.rotation ? x.rotation.replace('Day ', 'D') : ''}</span>
            </button>
          )
        })}
      </div>
      <div className="mx-pad mt-2 mb-pad flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line pt-2.5 text-[12px] text-muted">
        <span className="font-medium text-fg">{relativeDay(selected, today)}</span>
        {sel.rotation && <span>{sel.rotation}</span>}
        <span>{sel.hw === 0 ? 'Nothing due' : `${sel.hw} due`}</span>
        {sel.test.map((t) => (
          <span key={t.id} className="text-accent">Test · {classById(t.classId).shortName}</span>
        ))}
        {sel.meet && <span>{sel.meet.name}</span>}
        {sel.practice && <span>Practice {fmt.clock(sel.practice.start)}</span>}
        {!sel.rotation && !sel.meet && !sel.practice && sel.hw === 0 && <span className="text-faint">Free day</span>}
      </div>
    </Card>
  )
}

/* -------------------------------- Homework ------------------------------- */

export function HomeworkCard() {
  const { today } = useToday()
  const { addedAssignments } = usePreview()
  const [done, setDone] = useState<Record<string, boolean>>(() => Object.fromEntries(assignments.map((a) => [a.id, a.completed])))
  const horizon = addDays(today, 7)
  const items = [...assignments, ...addedAssignments]
    .filter((a) => isoDay(a.due) >= today && isoDay(a.due) < horizon)
    .sort((a, b) => a.due.localeCompare(b.due))
  const groups = useMemo(() => {
    const m = new Map<string, typeof items>()
    items.forEach((a) => m.set(isoDay(a.due), [...(m.get(isoDay(a.due)) ?? []), a]))
    return [...m.entries()]
  }, [items])
  const open = items.filter((a) => !(done[a.id] ?? a.completed)).length

  return (
    <Card to="/school" label="Homework">
      <CardHeader
        title="Homework · next 7 days"
        to="/school"
        action={<span className="text-[11px] text-faint num">{open} open</span>}
      />
      {groups.length === 0 ? (
        <EmptyState compact icon={BookOpenCheck} title="Nothing due this week" body="Enjoy it. New Schoology items show up here after the next sync." />
      ) : (
        <div className="pb-2">
          {groups.map(([day, list]) => (
            <div key={day}>
              <div className="flex items-baseline gap-2 px-pad pt-2 pb-1">
                <span className="text-[11.5px] font-medium text-fg">{relativeDay(day, today)}</span>
                <span className="text-[11px] text-faint">{fmt.monthDay(day)}</span>
              </div>
              <ul>
                {list.map((a) => {
                  const c = classById(a.classId)
                  const isDone = done[a.id] ?? a.completed
                  return (
                    <li key={a.id} className="flex min-h-row items-center gap-3 px-pad py-1.5 hover:bg-hover/60">
                      <Checkbox checked={isDone} onChange={(v) => setDone((d) => ({ ...d, [a.id]: v }))} label={`Mark ${a.title} done`} />
                      <span className="min-w-0 flex-1">
                        <span className={cx('line-clamp-2 block text-[13px] leading-snug', isDone ? 'text-faint line-through decoration-faint' : 'text-fg')}>{a.title}</span>
                        <span className="flex items-center gap-1.5 text-[11.5px] text-faint">
                          <ClassDot color={c.color} className="size-1.5" />
                          <span>{c.name}</span>
                        </span>
                      </span>
                      {a.source === 'Muse' && <Badge tone="accent" className="hidden @md:inline-flex">Muse</Badge>}
                      <span className="w-14 shrink-0 text-right text-[11.5px] text-muted num">{fmt.time(a.due)}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      )}
    </Card>
  )
}

/* --------------------------------- Tests --------------------------------- */

export function TestsCard() {
  const { today } = useToday()
  const upcoming = tests.filter((t) => isoDay(t.date) >= today).sort((a, b) => a.date.localeCompare(b.date))
  return (
    <Card to="/school" label="Upcoming tests">
      <CardHeader title="Upcoming tests" to="/school" />
      {upcoming.length === 0 ? (
        <EmptyState compact icon={CalendarCheck2} title="No tests coming up" />
      ) : (
        <ul className="pb-2">
          {upcoming.map((t) => {
            const c = classById(t.classId)
            const isToday = isoDay(t.date) === today
            return (
              <li key={t.id} className="flex items-center gap-3 px-pad py-2">
                <span className={cx('flex w-10 shrink-0 flex-col items-center rounded-inner border py-1', isToday ? 'border-accent/50 text-accent' : 'border-line text-muted')}>
                  <span className="text-[9.5px] font-semibold uppercase">{fmt.weekdayShort(t.date)}</span>
                  <span className="text-[14px] leading-tight font-semibold num">{fmt.dayNum(t.date)}</span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-2 block text-[13px] leading-snug">{t.title}</span>
                  <span className="flex items-center gap-1.5 text-[11.5px] text-faint">
                    <ClassDot color={c.color} className="size-1.5" />
                    <span>{c.name}</span>
                  </span>
                </span>
                {t.quizId ? (
                  <Link to={`/study/${t.quizId}/take`} className="shrink-0 rounded-inner border border-line-strong px-2 py-1 text-[11.5px] font-medium text-muted hover:bg-hover hover:text-fg">
                    Practice
                  </Link>
                ) : (
                  <span className="shrink-0 text-[11px] text-faint">{relativeDay(t.date, today)}</span>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </Card>
  )
}

/* ------------------------------- Next meet ------------------------------- */

export function NextMeetCard() {
  const { today } = useToday()
  const next = meets.filter((m) => m.status === 'upcoming').sort((a, b) => a.date.localeCompare(b.date))[0]
  if (!next) {
    return (
      <Card to="/swim" label="Next meet">
        <CardHeader title="Next meet" to="/swim" />
        <EmptyState compact icon={Waves} title="No meets scheduled" />
      </Card>
    )
  }
  const inDays = daysBetween(today, next.date)
  return (
    <Card to="/swim" label="Next meet">
      <CardHeader title="Next meet" to="/swim" sync={syncLabel(swimSync.source, swimSync.syncedAt, '2027-01-04')} />
      <div className="px-pad pb-pad">
        <p className="text-[15px] font-semibold leading-snug tracking-tight">{next.name}</p>
        <p className="mt-0.5 text-[12px] text-muted">
          {fmt.medium(next.date)} · in {inDays} days
        </p>
        <div className="mt-3 flex items-end justify-between gap-3 rounded-inner border border-line bg-raised px-3 py-2.5">
          <div>
            <p className="text-[10.5px] font-medium uppercase tracking-wide text-faint">Warm-up</p>
            <p className="text-[22px] leading-none font-semibold tracking-tight num">{next.warmUp}</p>
          </div>
          <p className="text-right text-[11.5px] text-muted">{next.arrival}</p>
        </div>
        <p className="mt-2.5 flex items-center gap-1.5 text-[12px] text-muted">
          <MapPin className="size-3.5 text-faint" /> {next.venue}
        </p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {next.events.map((e) => (
            <span key={e.event} className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-2 py-0.5 text-[11.5px]">
              {e.event}
              <span className="text-faint num">#{e.eventNumber}</span>
            </span>
          ))}
        </div>
      </div>
    </Card>
  )
}

/* ------------------------------- Best times ------------------------------ */

export function BestTimesCard() {
  const latest = [...bestTimes].sort((a, b) => b.date.localeCompare(a.date))[0]
  return (
    <Card to="/swim" label="Best times">
      <CardHeader title="Best times" to="/swim" />
      <table className="w-full text-[12.5px]">
        <tbody>
          {bestTimes.map((b) => (
            <tr key={b.event} className="border-t border-line first:border-t-0">
              <td className="py-1.5 pl-pad text-muted">{b.event}</td>
              <td className="py-1.5 text-right font-medium num">{formatSwimTime(b.time, b.approximate)}</td>
              <td className="py-1.5 pr-pad text-right text-[11.5px] text-success num">{formatDrop(b.time, b.previous, b.approximate)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mx-pad mt-1 mb-pad flex items-center gap-2 rounded-inner bg-raised px-2.5 py-2 text-[11.5px]">
        <ArrowDownRight className="size-3.5 text-success" />
        <span className="text-muted">
          Latest drop: <span className="text-fg">{latest.event} {formatSwimTime(latest.time, latest.approximate)}</span> · {fmt.monthDay(latest.date)}
        </span>
      </div>
    </Card>
  )
}

/* ------------------------------- 50 Free chart --------------------------- */

export function FreeChartCard() {
  const data = results
    .filter((r) => r.event === '50 Free')
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((r) => ({ label: fmt.monthDay(r.date) + (r.date < '2025' ? " '24" : ''), time: r.time }))
  return (
    <Card to="/swim" label="50 Free progression">
      <CardHeader title="50 Free progression" to="/swim" action={<Clock className="size-3.5 text-faint" />} />
      <div className="h-[132px] px-1 pb-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 6, right: 22, bottom: 0, left: -8 }}>
            <CartesianGrid vertical={false} stroke="var(--border)" />
            <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: 'var(--text-faint)', fontSize: 10 }} interval={0} />
            <YAxis
              reversed
              domain={['dataMin - 0.5', 'dataMax + 0.5']}
              tickLine={false}
              axisLine={false}
              width={40}
              tick={{ fill: 'var(--text-faint)', fontSize: 10 }}
              tickFormatter={(v: number) => v.toFixed(1)}
            />
            <Tooltip
              cursor={{ stroke: 'var(--border-strong)' }}
              contentStyle={{ background: 'var(--surface-raised)', border: '1px solid var(--border-strong)', borderRadius: 8, fontSize: 12 }}
              labelStyle={{ color: 'var(--text-muted)' }}
              itemStyle={{ color: 'var(--text)' }}
              formatter={(v) => [formatSwimTime(Number(v)), '50 Free']}
            />
            <Line type="monotone" dataKey="time" stroke="var(--accent)" strokeWidth={2} dot={{ r: 4, fill: 'var(--accent)', stroke: 'var(--surface)', strokeWidth: 2 }} activeDot={{ r: 5 }} isAnimationActive={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="px-pad pb-pad text-[11px] text-faint">Lower is faster. Best 35.15 at Turkey Trot.</p>
    </Card>
  )
}
