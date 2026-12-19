import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { X } from 'lucide-react'
import { quizzes } from '../data/quizzes'
import { classOf } from '../data/classes'
import { Page } from '../components/ui'
import NotFoundPage from './NotFoundPage'

const LETTERS = 'ABCDEFGH'

/**
 * One question at a time. Back always works; Next stays off until an answer
 * is picked, so no question can be skipped and lost. Local state only.
 */
export default function QuizRunnerPage() {
  const { id } = useParams()
  const nav = useNavigate()
  const quiz = quizzes.find((q) => q.id === id)
  const [i, setI] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>(() => quiz?.questions.map(() => null) ?? [])
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    document.title = `${quiz ? quiz.title : 'Not found'} · Dashboard`
  }, [quiz])
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [i, finished])

  if (!quiz) return <NotFoundPage />
  const q = quiz.questions[i]
  const last = i === quiz.questions.length - 1
  const pick = (k: number) => setAnswers((a) => a.map((v, j) => (j === i ? k : v)))

  const top = (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
      <Link to="/study" className="icon-btn" aria-label="Close quiz" style={{ marginLeft: -12 }}>
        <X size={18} className="svg" />
      </Link>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 14, fontWeight: 600 }}>{quiz.title}</p>
        <p className="meta">{classOf(quiz.classId).name}</p>
      </div>
    </div>
  )

  if (finished) {
    const right = quiz.questions.filter((qq, k) => answers[k] === qq.correct_index).length
    return (
      <Page>
        {top}
        <h1 className="h1">{right} of {quiz.questions.length}</h1>
        <p className="lede">Practice run. Nothing is sent to school.</p>
        <div style={{ display: 'flex', gap: 8, marginTop: 24 }}>
          <button className="btn" onClick={() => { setAnswers(quiz.questions.map(() => null)); setI(0); setFinished(false) }}>Try again</button>
          <Link to="/study" className="btn primary">Done</Link>
        </div>
        <section className="section">
          <div className="section-head"><h2 className="label">Review</h2></div>
          {quiz.questions.map((qq, k) => {
            const mine = answers[k]
            const ok = mine === qq.correct_index
            return (
              <div key={k} className="row" style={{ display: 'block', padding: '16px 0' }}>
                <p className="meta">Question {k + 1} · {ok ? 'Right' : 'Missed'}</p>
                <p className="row-title" style={{ marginTop: 4 }}>{qq.prompt}</p>
                {!ok && mine != null && <p className="row-sub" style={{ marginTop: 8 }}>Your answer: {qq.options[mine]}</p>}
                <p className="row-sub" style={{ marginTop: ok ? 8 : 0, color: 'var(--ink)' }}>Correct answer: {qq.options[qq.correct_index]}</p>
                <p className="row-sub" style={{ marginTop: 8 }}>{qq.explanation}</p>
              </div>
            )
          })}
        </section>
      </Page>
    )
  }

  return (
    <Page>
      {top}
      <p className="meta">Question {i + 1} of {quiz.questions.length}</p>
      <h1 style={{ marginTop: 8, fontSize: 20, fontWeight: 600, lineHeight: 1.4, letterSpacing: '-0.01em' }}>{q.prompt}</h1>
      <div role="radiogroup" aria-label="Answers" style={{ marginTop: 24 }}>
        {q.options.map((o, k) => (
          <button key={k} role="radio" aria-checked={answers[i] === k} className="option" onClick={() => pick(k)}>
            <span className="letter">{LETTERS[k]}</span>
            <span style={{ flex: 1 }}>{o}</span>
          </button>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginTop: 32 }}>
        <button className="btn ghost" onClick={() => (i === 0 ? nav('/study') : setI(i - 1))}>Back</button>
        <button className="btn primary" disabled={answers[i] == null} onClick={() => (last ? setFinished(true) : setI(i + 1))}>
          {last ? 'Finish' : 'Next'}
        </button>
      </div>
    </Page>
  )
}
