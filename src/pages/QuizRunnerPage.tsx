import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, FileQuestion, X } from 'lucide-react'
import { attempts, quizzes } from '../data/quizzes'
import { useStore } from '../state/store'
import { cx, Dot, Empty } from '../components/ui/ui'

/**
 * Chrome-less, presentational runner. Selections are local state only:
 * no grading, no timers, no focus tracking, no fullscreen. The finish screen
 * shows the stored sample attempt.
 */
export default function QuizRunnerPage() {
  const { id } = useParams()
  const nav = useNavigate()
  const { classOf } = useStore()
  const quiz = quizzes.find((q) => q.id === id)
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<Record<number, number | null>>({})
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    document.title = `${quiz ? quiz.title : 'Quiz'} · Dashboard`
  }, [quiz])

  if (!quiz) {
    return (
      <div className="grid min-h-dvh place-items-center bg-bg px-6">
        <Empty icon={FileQuestion} title="Quiz not found" action={<Link to="/study" className="btn">Back to Study</Link>} />
      </div>
    )
  }

  const n = quiz.questions.length
  const q = quiz.questions[i]
  const answered = picked[i] !== undefined && picked[i] !== null
  const last = i === n - 1
  const advance = () => (last ? setFinished(true) : setI(i + 1))

  return (
    <div className="flex min-h-dvh flex-col bg-bg">
      <header className="sticky top-0 z-10 bg-bg">
        <div className="mx-auto flex h-16 max-w-[720px] items-center gap-3 px-5">
          <button className="icon-btn -ml-2" aria-label="Exit quiz" onClick={() => nav('/study')}>
            <X size={20} strokeWidth={1.75} />
          </button>
          <div className="min-w-0 flex-1">
            <p className="text-[14.5px] font-medium leading-tight">{quiz.title}</p>
            <p className="t-meta flex items-center gap-1.5"><Dot color={classOf(quiz.classId).color} className="!size-1.5" /> {quiz.subject}</p>
          </div>
          {!finished && <span className="num t-sub">{i + 1} of {n}</span>}
        </div>
        <div className="h-[3px] bg-[var(--fill)]">
          <div className="ease h-full bg-[var(--ink)] transition-[width]" style={{ width: `${finished ? 100 : ((i + 1) / n) * 100}%` }} />
        </div>
      </header>

      {finished ? (
        <Results quizId={quiz.id} answeredNow={Object.values(picked).filter((v) => v !== null && v !== undefined).length} onRestart={() => { setFinished(false); setI(0); setPicked({}) }} />
      ) : (
        <>
          <main className="view mx-auto w-full max-w-[720px] flex-1 px-5 pt-10 pb-44" key={i}>
            <p className="t-label">Question {i + 1}</p>
            <h1 className="mt-2 text-[22px] leading-snug font-semibold tracking-[-0.02em]">{q.prompt}</h1>
            <div className="mt-7 space-y-2.5" role="radiogroup" aria-label="Answers">
              {q.options.map((o, k) => {
                const on = picked[i] === k
                return (
                  <button
                    key={k}
                    role="radio"
                    aria-checked={on}
                    onClick={() => setPicked((p) => ({ ...p, [i]: k }))}
                    className={cx('ease flex min-h-14 w-full items-center gap-4 rounded-[12px] border px-4 py-3 text-left transition-colors', on ? 'border-[var(--ink)] bg-[var(--sel)]' : 'border-line bg-panel hover:bg-[var(--hover)]')}
                  >
                    <span className={cx('grid size-8 shrink-0 place-items-center rounded-full text-[13.5px] font-semibold', on ? 'bg-[var(--pill-bg)] text-[var(--pill-ink)]' : 'bg-[var(--fill)] text-ink2')}>
                      {String.fromCharCode(65 + k)}
                    </span>
                    <span className="text-[16px] leading-snug">{o}</span>
                  </button>
                )
              })}
            </div>
          </main>

          <footer className="fixed inset-x-0 bottom-0 border-t border-line bg-bg pb-[env(safe-area-inset-bottom)]">
            <div className="mx-auto max-w-[720px] px-5 pt-3 pb-4">
              <div className="mb-3 flex flex-wrap justify-center gap-1.5" aria-label="Questions">
                {quiz.questions.map((_, k) => {
                  const state = picked[k] === null ? 'skipped' : picked[k] !== undefined ? 'answered' : 'open'
                  return (
                    <button
                      key={k}
                      onClick={() => setI(k)}
                      aria-label={`Question ${k + 1}, ${state}`}
                      aria-current={k === i}
                      className="grid size-7 place-items-center rounded-full"
                    >
                      <span
                        className={cx(
                          'block size-2.5 rounded-full',
                          state === 'answered' && 'bg-[var(--ink)]',
                          state === 'skipped' && 'border border-[var(--ink3)]',
                          state === 'open' && 'bg-[var(--line2)]',
                          k === i && 'ring-2 ring-[var(--ink2)] ring-offset-2 ring-offset-[var(--bg)]',
                        )}
                      />
                    </button>
                  )
                })}
              </div>
              <div className="flex items-center gap-2">
                {i > 0 ? (
                  <button className="btn" onClick={() => setI(i - 1)}>
                    <ArrowLeft size={16} strokeWidth={1.75} /> Back
                  </button>
                ) : (
                  <Link to="/study" className="btn ghost">Exit</Link>
                )}
                <span className="flex-1" />
                {!answered && (
                  <button className="btn ghost" onClick={() => { setPicked((p) => ({ ...p, [i]: null })); advance() }}>
                    Skip
                  </button>
                )}
                <button className="btn primary" disabled={!answered} onClick={advance}>
                  {last ? 'Finish' : 'Next'}
                </button>
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  )
}

function Results({ quizId, answeredNow, onRestart }: { quizId: string; answeredNow: number; onRestart: () => void }) {
  const quiz = quizzes.find((q) => q.id === quizId)!
  const sample = attempts.filter((a) => a.quizId === quizId && a.answers.length > 0).sort((a, b) => b.date.localeCompare(a.date))[0]
  return (
    <main className="view mx-auto w-full max-w-[720px] px-5 py-12">
      <p className="t-label">Sample result</p>
      <p className="num mt-1 text-[48px] leading-none font-semibold tracking-[-0.03em]">{sample ? `${sample.score}%` : '—'}</p>
      <p className="t-sub mt-2">
        You answered {answeredNow} of {quiz.questions.length} this run. Scoring arrives with the logic pass, so the score shown is a stored sample attempt.
      </p>
      <div className="mt-6 flex gap-2">
        <button className="btn" onClick={onRestart}>Try again</button>
        <Link to="/study" className="btn primary">Done</Link>
      </div>

      <h2 className="t-section mt-12 mb-2">Review</h2>
      <div className="divide-y divide-line">
        {quiz.questions.map((q, k) => {
          const a = sample?.answers[k]
          return (
            <div key={k} className="py-5">
              <p className="text-[15px] leading-snug"><span className="num mr-2 text-ink3">{k + 1}.</span>{q.prompt}</p>
              <div className="t-sub mt-2 space-y-0.5">
                {a !== undefined && <p>Sample answer: <span className="text-ink">{a === null ? 'Skipped' : q.options[a]}</span></p>}
                <p>Answer: <span className="text-ink">{q.options[q.correct_index]}</span></p>
              </div>
              <p className="t-sub mt-2">{q.explanation}</p>
            </div>
          )
        })}
      </div>
    </main>
  )
}
