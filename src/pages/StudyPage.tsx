import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowUpRight, NotebookPen } from 'lucide-react'
import { useStore } from '../state/store'
import { attempts, quizzes } from '../data/quizzes'
import { fmt, relDay } from '../lib/dates'
import { Dialog, Dot, Empty, Page, PageHead, Section } from '../components/ui/ui'
import type { Quiz } from '../types'

function QuizDetail({ quiz, onClose }: { quiz: Quiz | null; onClose: () => void }) {
  const nav = useNavigate()
  const { classOf } = useStore()
  if (!quiz) return null
  const history = attempts.filter((a) => a.quizId === quiz.id).sort((a, b) => b.date.localeCompare(a.date))
  return (
    <Dialog
      open
      onClose={onClose}
      title={quiz.title}
      width={500}
      footer={<button className="btn primary" onClick={() => nav(`/study/${quiz.id}/take`)}>Start practice</button>}
    >
      <p className="t-sub flex items-center gap-2">
        <Dot color={classOf(quiz.classId).color} /> {quiz.subject} · {quiz.questions.length} questions
      </p>
      <p className="t-label mt-5 mb-1.5">Covers</p>
      <ul className="space-y-1">
        {quiz.topics.map((t) => (
          <li key={t} className="t-body">{t}</li>
        ))}
      </ul>
      <p className="t-label mt-5 mb-1.5">Past attempts</p>
      {history.length === 0 ? (
        <p className="t-sub">Not tried yet.</p>
      ) : (
        <div className="divide-y divide-line">
          {history.map((a) => (
            <div key={a.id} className="flex items-baseline gap-4 py-2.5">
              <span className="num w-12 text-[15px] font-semibold">{a.score}%</span>
              <span className="flex-1">
                <span className="block text-[14px]">{relDay(a.date)}, {fmt.time(a.date)}</span>
                <span className="t-meta">{a.integrity}</span>
              </span>
            </div>
          ))}
        </div>
      )}
    </Dialog>
  )
}

export default function StudyPage() {
  const { classOf, prefs } = useStore()
  const [open, setOpen] = useState<Quiz | null>(null)
  const ready = quizzes.filter((q) => q.status === 'ready')
  const lincgo = prefs.links.find((l) => l.id === 'lincgo')

  return (
    <Page>
      <PageHead title="Study" sub="Practice quizzes. Real schoolwork stays in Schoology." />
      <Section title="Quizzes" first>
        {ready.length === 0 ? (
          <Empty icon={NotebookPen} title="No practice quizzes yet" body="Quizzes Muse drafts show up here after you approve them." />
        ) : (
          <div className="space-y-2">
            {ready.map((q) => {
              const last = attempts.filter((a) => a.quizId === q.id).sort((a, b) => b.date.localeCompare(a.date))[0]
              return (
                <button key={q.id} onClick={() => setOpen(q)} className="row link w-full text-left">
                  <span className="lead"><Dot color={classOf(q.classId).color} /></span>
                  <span className="title">{q.title}</span>
                  <span className="side">{last ? <><span className="font-semibold text-ink">{last.score}%</span> · {relDay(last.date)}</> : 'Not tried'}</span>
                  <span className="subtitle">{q.subject} · {q.questions.length} questions</span>
                </button>
              )
            })}
          </div>
        )}
      </Section>
      <p className="t-meta mt-8 px-3">
        Lincgo is still required for school assignments.{' '}
        {lincgo?.url ? (
          <a href={lincgo.url} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-0.5 text-[var(--link)]">Open Lincgo <ArrowUpRight size={13} /></a>
        ) : (
          <span>Add its address on the Links page to open it from here.</span>
        )}
      </p>
      <QuizDetail quiz={open} onClose={() => setOpen(null)} />
    </Page>
  )
}
