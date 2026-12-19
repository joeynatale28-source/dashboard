import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpenCheck, CalendarCheck2, Plus } from 'lucide-react'
import { useStore } from '../state/store'
import { TODAY } from '../data/today'
import { dayType, nextMeeting, periodsFor } from '../data/schedule'
import { assignments, tests } from '../data/school'
import { dayOf, fmt, relDay } from '../lib/dates'
import { CheckCircle, Dot, Empty, Page, PageHead, Section, Seg } from '../components/ui/ui'
import type { Assignment, DayType } from '../types'

function Schedule() {
  const { classOf } = useStore()
  const schoolToday = dayType(TODAY)
  const shownDay = schoolToday ? TODAY : nextMeeting(null, TODAY)
  const actual = dayType(shownDay) as DayType
  const [view, setView] = useState<DayType>(actual)
  const label = schoolToday ? 'Today' : relDay(shownDay)
  return (
    <Section
      first
      title={`${label} · ${view} — periods ${view === 'Day 1' ? '1–4' : '5–8'}`}
      aside={<Seg label="Preview day" value={view} onChange={setView} options={[{ value: 'Day 1', label: 'Day 1' }, { value: 'Day 2', label: 'Day 2' }]} />}
    >
      {view !== actual && <p className="t-meta mb-2 px-3">Preview. {label} is {actual}.</p>}
      <div className="space-y-2">
        {periodsFor(view).map((p) => {
          const c = classOf(p.classId)
          return (
            <div key={p.period} className="row">
              <span className="lead num text-[13.5px] text-ink3">{p.period}</span>
              <span className="title flex items-center gap-2.5">
                <Dot color={c.color} /> {c.name}
              </span>
              <span className="side">
                {fmt.clock(p.start)} – {fmt.clock(p.end)}
              </span>
              <span className="subtitle">
                {c.teacher} · Room {c.room}
              </span>
            </div>
          )
        })}
      </div>
    </Section>
  )
}

export default function SchoolPage() {
  const { classOf, added, setAddOpen } = useStore()
  const [filter, setFilter] = useState<'all' | 'today' | 'tests'>('all')
  const [done, setDone] = useState<Record<string, boolean>>({})
  const all = useMemo(() => [...assignments, ...added].filter((a) => dayOf(a.due) >= TODAY).sort((a, b) => a.due.localeCompare(b.due)), [added])
  const hw = filter === 'today' ? all.filter((a) => dayOf(a.due) === TODAY) : all
  const groups = useMemo(() => {
    const m = new Map<string, Assignment[]>()
    hw.forEach((a) => m.set(dayOf(a.due), [...(m.get(dayOf(a.due)) ?? []), a]))
    return [...m.entries()]
  }, [hw])
  const upcomingTests = tests.filter((t) => dayOf(t.date) >= TODAY && (filter !== 'today' || dayOf(t.date) === TODAY))

  return (
    <Page>
      <PageHead
        title="School"
        actions={
          <>
            <Seg label="Filter" value={filter} onChange={setFilter} options={[{ value: 'all', label: 'All' }, { value: 'today', label: 'Today' }, { value: 'tests', label: 'Tests' }]} />
            <button className="btn" onClick={() => setAddOpen(true)}>
              <Plus size={16} strokeWidth={1.75} /> Add item
            </button>
          </>
        }
      />

      {filter !== 'tests' && <Schedule />}

      {filter !== 'tests' && (
        <Section title="Homework">
          {groups.length === 0 ? (
            <Empty icon={BookOpenCheck} title={filter === 'today' ? 'Nothing due today' : 'Nothing due'} />
          ) : (
            groups.map(([day, list]) => (
              <div key={day} className="mb-3">
                <p className="t-label px-3 pt-2 pb-1">
                  {relDay(day)}
                  {relDay(day) !== fmt.wmd(day) && <span className="text-ink3"> · {fmt.md(day)}</span>}
                </p>
                <div className="space-y-2">
                  {list.map((a) => {
                    const c = classOf(a.classId)
                    const isDone = done[a.id] ?? a.done
                    return (
                      <div key={a.id} className="row">
                        <span className="lead">
                          <CheckCircle on={isDone} onChange={(v) => setDone((d) => ({ ...d, [a.id]: v }))} label={`Mark ${a.title} done`} />
                        </span>
                        <span className={isDone ? 'title text-ink3 line-through' : 'title'}>{a.title}</span>
                        <span className="side">{fmt.time(a.due)}</span>
                        <span className="subtitle flex flex-wrap items-center gap-x-2">
                          <Dot color={c.color} /> {c.name}
                          {a.submission && <span className="text-ink3">· {a.submission}</span>}
                          {a.source !== 'Schoology' && <span className="text-ink3">· {a.source}</span>}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))
          )}
        </Section>
      )}

      <Section title="Tests" first={filter === 'tests'}>
        {upcomingTests.length === 0 ? (
          <Empty icon={CalendarCheck2} title="No tests coming up" />
        ) : (
          <div className="space-y-2">
            {upcomingTests.map((t) => {
              const c = classOf(t.classId)
              return (
                <div key={t.id} className="row">
                  <span className="lead">
                    <Dot color={c.color} />
                  </span>
                  <span className="title">{t.title}</span>
                  <span className="side">{relDay(t.date)}</span>
                  <span className="subtitle flex flex-wrap items-center gap-x-2">
                    {c.name} · {fmt.time(t.date)}
                    {t.quizId && (
                      <Link to={`/study/${t.quizId}/take`} className="text-[var(--link)] hover:underline">
                        Study
                      </Link>
                    )}
                  </span>
                </div>
              )
            })}
          </div>
        )}
      </Section>
    </Page>
  )
}
