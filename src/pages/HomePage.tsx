import { Link } from 'react-router-dom'
import { CalendarCheck2, Coffee, Waves } from 'lucide-react'
import { useStore } from '../state/store'
import { TODAY, weather } from '../data/today'
import { dayType, periodsFor, practiceOn, nextMeeting } from '../data/schedule'
import { assignments, tests } from '../data/school'
import { bestTimes, upcomingMeets } from '../data/swim'
import { addDays, dayOf, daysBetween, fmt, greeting, relDay } from '../lib/dates'
import { swimTime } from '../lib/swim'
import { BrandIcon } from '../components/ui/BrandIcon'
import { CheckCircle, Dot, Empty, Page, Section } from '../components/ui/ui'
import { useState } from 'react'

function Today() {
  const { classOf } = useStore()
  const day = dayType(TODAY)
  const practice = practiceOn(TODAY)
  const rows = [
    ...(day ? periodsFor(day).map((p) => ({ key: `p${p.period}`, time: p.start, color: classOf(p.classId).color, title: classOf(p.classId).name, sub: `Period ${p.period} · ${classOf(p.classId).teacher} · Room ${classOf(p.classId).room}` })) : []),
    ...(practice ? [{ key: 'practice', time: practice.start, color: '', title: 'Rapids practice', sub: `${practice.venue} · until ${fmt.clock(practice.end)}` }] : []),
  ]
  const next = nextMeeting(null, addDays(TODAY, 1))
  return (
    <Section title="Today" first aside={day && <span className="t-meta">{day}, periods {day === 'Day 1' ? '1–4' : '5–8'}</span>}>
      {rows.length === 0 ? (
        <Empty icon={Coffee} title="No school today" body={`Next school day is ${relDay(next)}, ${dayType(next)}.`} />
      ) : (
        <div className="space-y-2">
          {rows.map((r) => (
            <div key={r.key} className="row">
              <span className="lead">{r.color ? <Dot color={r.color} /> : <Waves size={16} strokeWidth={1.75} className="text-ink2" />}</span>
              <span className="title">{r.title}</span>
              <span className="side">{fmt.clock(r.time)}</span>
              <span className="subtitle">{r.sub}</span>
            </div>
          ))}
        </div>
      )}
    </Section>
  )
}

function DueSoon() {
  const { classOf, added } = useStore()
  const end = addDays(TODAY, 7)
  const [done, setDone] = useState<Record<string, boolean>>({})
  type DueRow = { id: string; when: string; title: string; classId: string; kind: 'hw' | 'test'; done: boolean; quizId?: string }
  const items: DueRow[] = [
    ...[...assignments, ...added].map((a) => ({ id: a.id, when: a.due, title: a.title, classId: a.classId, kind: 'hw' as const, done: a.done })),
    ...tests.map((t) => ({ id: t.id, when: t.date, title: t.title, classId: t.classId, kind: 'test' as const, done: false, quizId: t.quizId })),
  ]
    .filter((x) => dayOf(x.when) >= TODAY && dayOf(x.when) < end && !x.done)
    .sort((a, b) => a.when.localeCompare(b.when))
  // Home stays short: the next five, the rest live on School.
  const more = Math.max(0, items.length - 5)
  items.splice(5)
  // One coloured mark per screen: only the soonest test.
  const urgent = items.find((x) => x.kind === 'test')?.id

  return (
    <Section title="Due soon" aside={<Link to="/school" className="t-meta hover:text-ink">School</Link>}>
      {items.length === 0 ? (
        <Empty icon={CalendarCheck2} title="Nothing due this week" />
      ) : (
        <div className="space-y-2">
          {items.map((x) => {
            const c = classOf(x.classId)
            const isDone = done[x.id] ?? x.done
            return (
              <div key={x.id} className="row">
                <span className="lead">
                  {x.kind === 'hw' ? <CheckCircle on={isDone} onChange={(v) => setDone((d) => ({ ...d, [x.id]: v }))} label={`Mark ${x.title} done`} /> : <Dot color={c.color} />}
                </span>
                <span className={isDone ? 'title text-ink3 line-through' : 'title'}>
                  {x.kind === 'test' && <span className={x.id === urgent ? 'mr-2 rounded-full bg-[color-mix(in_srgb,var(--blue)_18%,transparent)] px-2 py-0.5 text-[12.5px] font-medium text-[var(--link)]' : 'mr-2 text-ink2'}>Test</span>}
                  {x.title}
                </span>
                <span className="side">{relDay(x.when)}</span>
                <span className="subtitle flex items-center gap-2">
                  {x.kind === 'hw' && <Dot color={c.color} />}
                  {c.name} · {fmt.time(x.when)}
                </span>
              </div>
            )
          })}
          {more > 0 && (
            <Link to="/school" className="t-sub block px-3 pt-1 hover:text-ink">
              {more} more this week
            </Link>
          )}
        </div>
      )}
    </Section>
  )
}

function NextMeet() {
  const m = upcomingMeets[0]
  if (!m) return null
  return (
    <Section title="Next meet" aside={<Link to="/swim" className="t-meta hover:text-ink">Swim</Link>}>
      <div className="px-3">
        <p className="text-[17px] font-semibold tracking-[-0.01em]">{m.name}</p>
        <p className="t-sub">
          {fmt.long(m.date)} · in {daysBetween(TODAY, m.date)} days · {m.venue}
        </p>
        <div className="mt-4 flex flex-wrap items-end gap-x-10 gap-y-3">
          <div>
            <p className="t-label">Warm-up</p>
            <p className="num text-[28px] font-semibold tracking-[-0.03em]">{m.warmUp}</p>
          </div>
          <div className="pb-1.5">
            <p className="t-label">Events</p>
            <p className="t-body">{m.events.map((e) => e.event).join(', ')}</p>
          </div>
        </div>
        <table className="mt-5 w-full max-w-[420px] text-[14.5px]">
          <thead>
            <tr className="t-label text-left">
              <th className="pb-1.5 font-medium">Best times</th>
              <th className="pb-1.5 text-right font-medium">Time</th>
            </tr>
          </thead>
          <tbody>
            {bestTimes.map((b) => (
              <tr key={b.event} className="border-t border-line">
                <td className="py-2 text-ink2">{b.event}</td>
                <td className="num py-2 text-right font-medium">{swimTime(b.seconds, b.approximate)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  )
}

export default function HomePage() {
  const { prefs, classOf } = useStore()
  const day = dayType(TODAY)
  const testsToday = tests.filter((t) => dayOf(t.date) === TODAY)
  const favs = prefs.links.filter((l) => l.favorite && l.url)
  const b = prefs.homeBlocks

  return (
    <Page>
      <header>
        <h1 className="t-greet">{greeting()}, {prefs.displayName}</h1>
        <p className="t-sub mt-1.5">
          {fmt.long(TODAY)}
          {day && ` · ${day}`} · {weather.temp}° {weather.summary.toLowerCase()} · {weather.hint}
        </p>
        {testsToday.length > 0 && (
          <p className="mt-4 text-[15px]">
            <span className="font-semibold">Test today</span>
            <span className="text-ink2"> — {testsToday.map((t) => classOf(t.classId).name).join(', ')}</span>
          </p>
        )}
        {prefs.welcome && <p className="t-body mt-4 max-w-[62ch] text-ink2">{prefs.welcome}</p>}
        {b.favorites && favs.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1" aria-label="Favorite links">
            {favs.map((l) => (
              <a key={l.id} href={l.url!} target="_blank" rel="noreferrer noopener" title={l.name} aria-label={l.name} className="ease grid size-11 place-items-center rounded-full text-ink transition-colors hover:bg-[var(--hover)]">
                <BrandIcon icon={l.icon} size={20} scale={l.scale} />
              </a>
            ))}
          </div>
        )}
      </header>
      <div className="mt-8">
        {b.today && <Today />}
        {b.due && <DueSoon />}
        {b.meet && <NextMeet />}
      </div>
    </Page>
  )
}
