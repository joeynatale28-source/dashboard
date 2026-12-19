import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { useUI } from '../state/ui'
import { TODAY } from '../data/today'
import { classOf, room } from '../data/classes'
import { dayType, nextSchoolDay, periodsFor } from '../data/schedule'
import { homework, tests } from '../data/school'
import { clock, date, dayOf, timeOf } from '../lib/dates'
import { AddItemSheet } from '../components/AddItemSheet'
import { HomeworkSheet, TestSheet } from '../components/ItemSheets'
import { Check, Page, Section } from '../components/ui'
import type { DayType, Homework, Test } from '../types'

function Periods({ day, dim }: { day: DayType; dim?: boolean }) {
  return (
    <div className={dim ? 'dim' : undefined}>
      {periodsFor(day).map((p) => {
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
      })}
    </div>
  )
}

export default function SchoolPage() {
  const { added } = useUI()
  const [preview, setPreview] = useState(false)
  const [adding, setAdding] = useState(false)
  const [done, setDone] = useState<Record<string, boolean>>({})
  const [openHw, setOpenHw] = useState<Homework | null>(null)
  const [openTest, setOpenTest] = useState<Test | null>(null)

  const schoolDay = nextSchoolDay(TODAY)
  const day = dayType(schoolDay)!
  const other: DayType = day === 'Day 1' ? 'Day 2' : 'Day 1'
  const heading = schoolDay === TODAY ? `Today · ${day}` : `Next school day · ${date(schoolDay, TODAY)} · ${day}`

  const isDone = (h: Homework) => done[h.id] ?? h.done
  const all = [...homework, ...added].filter((h) => dayOf(h.due) >= TODAY).sort((a, b) => a.due.localeCompare(b.due))
  const days = [...new Set(all.map((h) => dayOf(h.due)))]
  const upcomingTests = tests.filter((t) => dayOf(t.date) >= TODAY).sort((a, b) => a.date.localeCompare(b.date))

  return (
    <Page>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <h1 className="h1">School</h1>
        <button className="btn primary" onClick={() => setAdding(true)}>
          <Plus size={16} strokeWidth={2.25} /> Add item
        </button>
      </div>

      <Section label={heading} aside={<button className="text-btn" onClick={() => setPreview(!preview)}>{preview ? `Hide ${other}` : `Preview ${other}`}</button>}>
        <Periods day={day} />
        {preview && (
          <>
            <p className="meta" style={{ padding: '16px 0 0' }}>{other}</p>
            <Periods day={other} dim />
          </>
        )}
      </Section>

      <Section label="Homework">
        {days.map((d) => (
          <div key={d} className="group">
            <h3 className="meta">{date(d, TODAY)}</h3>
            {all.filter((h) => dayOf(h.due) === d).map((h) => (
              <button key={h.id} className="row tap" onClick={() => setOpenHw(h)}>
                <Check on={isDone(h)} onChange={(v) => setDone((x) => ({ ...x, [h.id]: v }))} label={`Mark ${h.title} done`} />
                <div className="row-main">
                  <p className={isDone(h) ? 'row-title done' : 'row-title'}>{h.title}</p>
                  <p className="row-sub">{classOf(h.classId).name}</p>
                </div>
                <span className="row-side">{isDone(h) && h.status === 'Not submitted' ? 'Done' : h.status}</span>
              </button>
            ))}
          </div>
        ))}
      </Section>

      <Section label="Tests and quizzes">
        {upcomingTests.map((t) => (
          <div key={t.id} className="row tap" role="button" tabIndex={0} onClick={() => setOpenTest(t)} onKeyDown={(e) => e.key === 'Enter' && setOpenTest(t)}>
            <div className="row-main">
              <p className="row-title">{t.title}</p>
              <p className="row-sub">{classOf(t.classId).name} · {date(t.date, TODAY)}, {timeOf(t.date)}</p>
            </div>
            {t.quizId && (
              <span className="row-side">
                <Link to={`/study/${t.quizId}`} className="link" onClick={(e) => e.stopPropagation()}>Study</Link>
              </span>
            )}
          </div>
        ))}
      </Section>

      <AddItemSheet open={adding} onClose={() => setAdding(false)} />
      <HomeworkSheet item={openHw} done={openHw ? isDone(openHw) : false} onClose={() => setOpenHw(null)} />
      <TestSheet test={openTest} onClose={() => setOpenTest(null)} />
    </Page>
  )
}
