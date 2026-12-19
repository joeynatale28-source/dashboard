import { useState } from 'react'
import { Link } from 'react-router-dom'
import { TODAY } from '../data/today'
import { classOf } from '../data/classes'
import { attempts, quizzes } from '../data/quizzes'
import { date } from '../lib/dates'
import { Sheet } from '../components/Sheet'
import { Fact, Page, Section } from '../components/ui'
import type { Quiz } from '../types'

const historyOf = (id: string) => attempts.filter((a) => a.quizId === id).sort((a, b) => b.date.localeCompare(a.date))

export default function StudyPage() {
  const [open, setOpen] = useState<Quiz | null>(null)
  return (
    <Page>
      <h1 className="h1">Study</h1>
      <p className="lede">Practice quizzes for what’s coming up in class.</p>

      <Section label="Quizzes">
        {quizzes.map((q) => {
          const h = historyOf(q.id)
          return (
            <div key={q.id} className="row tap" role="button" tabIndex={0} onClick={() => setOpen(q)} onKeyDown={(e) => e.key === 'Enter' && setOpen(q)}>
              <div className="row-main">
                <p className="row-title">{q.title}</p>
                <p className="row-sub">{classOf(q.classId).name}</p>
                <p className="meta">
                  {h.length ? `Last ${h[0].score}% · ${h.length} ${h.length === 1 ? 'attempt' : 'attempts'}` : 'Not tried yet'}
                </p>
              </div>
              <Link to={`/study/${q.id}`} className="btn primary" style={{ marginTop: 4 }} onClick={(e) => e.stopPropagation()}>Start</Link>
            </div>
          )
        })}
      </Section>

      {open && (
        <Sheet
          open
          onClose={() => setOpen(null)}
          title={open.title}
          actions={<Link to={`/study/${open.id}`} className="btn primary">Start</Link>}
        >
          <div className="facts">
            <Fact k="Class" v={classOf(open.classId).name} />
            <Fact k="Questions" v={open.questions.length} />
            <Fact k="Covers" v={open.topics.join(', ')} />
            {historyOf(open.id)[0] && <Fact k="Last try" v={`${historyOf(open.id)[0].score}% · ${date(historyOf(open.id)[0].date, TODAY)}`} />}
          </div>
        </Sheet>
      )}
    </Page>
  )
}
