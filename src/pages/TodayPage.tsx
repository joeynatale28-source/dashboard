import { useState } from 'react'
import { FileText, Waves } from 'lucide-react'
import { useNow, useUI } from '../state/ui'
import { TODAY, weather } from '../data/today'
import { classOf, room } from '../data/classes'
import { BREAK, dayType, nextMeeting, nextPractice, nextSchoolDay, onBreak, periodsFor, practiceOn } from '../data/schedule'
import { homework, tests } from '../data/school'
import { bestTimes, upcomingMeet } from '../data/swim'
import { welcome } from '../data/muse'
import { links } from '../data/links'
import { clock, date, dayOf, dayPart, longDate, timeOf } from '../lib/dates'
import { swimTime } from '../lib/swim'
import { BrandIcon } from '../components/BrandIcon'
import { HomeworkSheet, TestSheet } from '../components/ItemSheets'
import { Check, Page, Section } from '../components/ui'
import type { Homework, Test } from '../types'

function TodaySchedule() {
  const dt = dayType(TODAY)
  const practice = practiceOn(TODAY)
  const back = nextSchoolDay(TODAY)
  return (
    <Section label="Today">
      {dt ? (
        periodsFor(dt).map((p) => {
          const c = classOf(p.classId)
          return (
            <div key={p.period} className="row">
              <span className="row-lead">{p.period}</span>
              <div className="row-main">
                <p className="row-title">{c.name}</p>
                <p className="row-sub">{c.teacher} · {room(c.room)}</p>
              </div>
              <span className="row-side">{clock(p.start)} – {clock(p.end)}</span>
            </div>
          )
        })
      ) : (
        <div className="row">
          <div className="row-main">
            <p className="row-title">No school today</p>
            <p className="row-sub">
              {onBreak(TODAY) || (TODAY < BREAK.start && back > BREAK.end) ? `${BREAK.name}. ` : ''}
              Back {date(back, TODAY)}, {dayType(back)}.
            </p>
          </div>
        </div>
      )}
      {practice && (
        <div className="row">
          <span className="row-lead"><Waves size={16} className="svg" /></span>
          <div className="row-main">
            <p className="row-title">Swim practice</p>
            <p className="row-sub">{practice.venue}</p>
          </div>
          <span className="row-side">{clock(practice.start)} – {clock(practice.end)}</span>
        </div>
      )}
    </Section>
  )
}

function DueSoon() {
  const { added } = useUI()
  const [done, setDone] = useState<Record<string, boolean>>({})
  const [openHw, setOpenHw] = useState<Homework | null>(null)
  const [openTest, setOpenTest] = useState<Test | null>(null)
  // The next three school days, today included when it's a school day.
  const until = nextMeeting(null, TODAY, 2)
  type Item = { kind: 'hw'; when: string; hw: Homework } | { kind: 'test'; when: string; test: Test }
  const items: Item[] = [
    ...[...homework, ...added].filter((h) => !h.done).map((hw) => ({ kind: 'hw' as const, when: hw.due, hw })),
    ...tests.map((test) => ({ kind: 'test' as const, when: test.date, test })),
  ]
    .filter((x) => dayOf(x.when) >= TODAY && dayOf(x.when) <= until)
    .sort((a, b) => a.when.localeCompare(b.when))
  const testToday = tests.find((t) => dayOf(t.date) === TODAY)

  return (
    <Section label="Due soon">
      {testToday && (
        <p className="urgent" style={{ padding: '12px 0 0', fontWeight: 600 }}>
          Test today: {classOf(testToday.classId).name}, {timeOf(testToday.date)}
        </p>
      )}
      {items.length === 0 && (
        <div className="row"><p className="row-sub">Nothing due in the next few school days.</p></div>
      )}
      {items.map((x) =>
        x.kind === 'hw' ? (
          <button key={x.hw.id} className="row tap" onClick={() => setOpenHw(x.hw)}>
            <Check on={!!done[x.hw.id]} onChange={(v) => setDone((d) => ({ ...d, [x.hw.id]: v }))} label={`Mark ${x.hw.title} done`} />
            <div className="row-main">
              <p className={done[x.hw.id] ? 'row-title done' : 'row-title'}>{x.hw.title}</p>
              <p className="row-sub">{classOf(x.hw.classId).name} · {date(x.hw.due, TODAY)}</p>
            </div>
          </button>
        ) : (
          <button key={x.test.id} className="row tap" onClick={() => setOpenTest(x.test)}>
            <span className="row-lead"><FileText size={16} className="svg" /></span>
            <div className="row-main">
              <p className="row-title">{x.test.title}</p>
              <p className="row-sub">Test · {classOf(x.test.classId).name} · {date(x.test.date, TODAY)}</p>
            </div>
          </button>
        ),
      )}
      <HomeworkSheet item={openHw} done={openHw ? !!done[openHw.id] : false} onClose={() => setOpenHw(null)} />
      <TestSheet test={openTest} onClose={() => setOpenTest(null)} />
    </Section>
  )
}

function Swim() {
  const meet = upcomingMeet(TODAY)
  // Today's practice is already in the Today section; only name the next one otherwise.
  const practice = practiceOn(TODAY) ? null : nextPractice(TODAY)
  return (
    <Section label="Swim">
      <div className="lines">
        {meet && (
          <p>
            {meet.name} <span className="sub">· {date(meet.date, TODAY)} · {meet.venue}{meet.warmUp ? ` · warm-up ${meet.warmUp}` : ''}</span>
          </p>
        )}
        {practice && (
          <p>
            Next practice <span className="sub">· {date(practice.date, TODAY)} · {clock(practice.start)} – {clock(practice.end)}</span>
          </p>
        )}
      </div>
      <div style={{ marginTop: 8 }}>
        {bestTimes.map((b) => (
          <div key={b.event} className="row compact">
            <span className="row-main row-title">{b.event}</span>
            <span className="row-side strong">{swimTime(b.seconds, b.approximate)}</span>
          </div>
        ))}
      </div>
    </Section>
  )
}

export default function TodayPage() {
  const { name } = useUI()
  const now = useNow()
  const part = dayPart(now)
  const dt = dayType(TODAY)
  const dayLabel = dt ?? (onBreak(TODAY) ? BREAK.name : 'No school')
  return (
    <Page>
      <h1 className="h1">Good {part}, {name}</h1>
      <p className="lede">
        {longDate(TODAY)} · {dayLabel} · {weather.temp}°, {weather.summary} · {weather.advice}
      </p>
      <p className="prose">{welcome(now, TODAY)}</p>
      <TodaySchedule />
      <DueSoon />
      <Swim />
      <Section label="Links">
        <div className="links">
          {links.map((l) =>
            l.url ? (
              <a key={l.id} className="link-item" href={l.url} target="_blank" rel="noreferrer noopener">
                <BrandIcon icon={l.icon} size={16} />
                {l.name}
              </a>
            ) : (
              <span key={l.id} className="link-item">
                <BrandIcon icon={l.icon} size={16} />
                {l.name}
              </span>
            ),
          )}
        </div>
      </Section>
    </Page>
  )
}
