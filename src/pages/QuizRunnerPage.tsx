import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, CircleSlash, FileQuestion, RotateCcw, X } from 'lucide-react'
import { attempts, quizzes } from '../data/quizzes'
import { classById } from '../data/classes'
import { Badge, Button, ClassDot, cx, EmptyState, LinkButton } from '../components/ui/primitives'
import { formatDuration, integritySummary } from '../lib/study'

/**
 * Chrome-less, presentational quiz runner. Selections are local state only.
 * No grading, no timers, no fullscreen lock, no focus tracking: the results
 * screen shows the stored sample attempt.
 */
export default function QuizRunnerPage() {
  const { id } = useParams()
  const quiz = quizzes.find((q) => q.id === id)
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<Record<number, number>>({})
  const [finished, setFinished] = useState(false)

  if (!quiz) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-bg px-4">
        <EmptyState icon={FileQuestion} title="Quiz not found" body="It may have been removed or not approved yet." action={<LinkButton to="/study">Back to Study</LinkButton>} />
      </div>
    )
  }

  const q = quiz.questions[index]
  const total = quiz.questions.length
  const isLast = index === total - 1
  const c = classById(quiz.classId)

  return (
    <div className="flex min-h-dvh flex-col bg-bg">
      <header className="sticky top-0 z-10 border-b border-line bg-bg/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-3xl items-center gap-3 px-4">
          <Link to="/study" aria-label="Exit quiz" className="-ml-2 inline-flex size-9 items-center justify-center rounded-inner text-muted hover:bg-hover hover:text-fg">
            <X className="size-4" />
          </Link>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-medium">{quiz.title}</p>
            <p className="flex items-center gap-1.5 truncate text-[11px] text-faint">
              <ClassDot color={c.color} className="size-1.5" /> {quiz.subject}
            </p>
          </div>
          {!finished && <span className="text-[12px] text-muted num">{index + 1} of {total}</span>}
        </div>
        <div className="h-0.5 bg-line">
          <div className="h-full bg-accent transition-[width] duration-300" style={{ width: `${finished ? 100 : ((index + 1) / total) * 100}%` }} />
        </div>
      </header>

      {finished ? (
        <Results quizId={quiz.id} onRestart={() => { setFinished(false); setIndex(0); setSelected({}) }} />
      ) : (
        <>
          <main className="mx-auto w-full max-w-3xl flex-1 px-4 pt-8 pb-36 sm:pt-14">
            <div className="mb-6 flex gap-1" aria-hidden>
              {quiz.questions.map((_, i) => (
                <span key={i} className={cx('h-1 flex-1 rounded-full', i < index ? 'bg-muted' : i === index ? 'bg-fg' : 'bg-line-strong')} />
              ))}
            </div>
            <p className="text-[12px] font-medium text-faint">Question {index + 1}</p>
            <h1 className="mt-2 text-[20px] leading-snug font-medium tracking-tight sm:text-[24px]">{q.prompt}</h1>
            <div role="radiogroup" aria-label="Answers" className="mt-8 space-y-2.5">
              {q.options.map((opt, i) => {
                const on = selected[index] === i
                return (
                  <button
                    key={i}
                    role="radio"
                    aria-checked={on}
                    onClick={() => setSelected((s) => ({ ...s, [index]: i }))}
                    className={cx(
                      'flex w-full items-center gap-4 rounded-card border px-4 py-4 text-left transition-colors',
                      on ? 'border-accent bg-[color-mix(in_oklab,var(--accent)_10%,var(--surface))]' : 'border-line bg-surface hover:border-line-strong hover:bg-raised',
                    )}
                  >
                    <span
                      className={cx(
                        'inline-flex size-7 shrink-0 items-center justify-center rounded-full border text-[12px] font-semibold',
                        on ? 'border-accent bg-accent text-[var(--accent-contrast)]' : 'border-line-strong text-muted',
                      )}
                    >
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="text-[15px] leading-snug sm:text-[16px]">{opt}</span>
                  </button>
                )
              })}
            </div>
          </main>
          <footer className="fixed inset-x-0 bottom-0 border-t border-line bg-bg/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
            <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-3">
              <Button
                icon={ArrowLeft}
                variant="ghost"
                disabled={index === 0 || !quiz.strictness.allow_back}
                title={!quiz.strictness.allow_back ? 'Going back is off for this quiz' : undefined}
                onClick={() => setIndex((i) => Math.max(0, i - 1))}
                className="h-11"
              >
                Back
              </Button>
              <span className="flex-1 text-center text-[11.5px] text-faint">{!quiz.strictness.allow_back && 'Back is off for this quiz'}</span>
              {isLast ? (
                <Button variant="primary" icon={Check} onClick={() => setFinished(true)} className="h-11 px-5">
                  Finish
                </Button>
              ) : (
                <Button variant="primary" onClick={() => setIndex((i) => Math.min(total - 1, i + 1))} className="h-11 px-5">
                  Next <ArrowRight className="size-4" />
                </Button>
              )}
            </div>
          </footer>
        </>
      )}
    </div>
  )
}

function Results({ quizId, onRestart }: { quizId: string; onRestart: () => void }) {
  const quiz = quizzes.find((q) => q.id === quizId)!
  const sample = attempts.filter((a) => a.quizId === quizId && a.responses.length > 0).sort((a, b) => b.date.localeCompare(a.date))[0]

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10">
      <div className="rounded-card border border-line bg-surface p-6 text-center">
        <p className="text-[12px] font-medium text-faint">Sample result</p>
        {sample ? (
          <>
            <p className="mt-2 text-[56px] leading-none font-semibold tracking-tight num">{sample.scorePercent}%</p>
            <p className="mt-2 text-[13px] text-muted num">
              {sample.correctCount} of {quiz.questions.length} correct · {formatDuration(sample.durationSeconds)}
            </p>
            <div className="mt-3 flex justify-center">
              <Badge>{integritySummary(sample.integrity)}</Badge>
            </div>
          </>
        ) : (
          <p className="mt-2 text-[15px] text-muted">No sample attempt for this quiz yet.</p>
        )}
        <p className="mt-4 text-[11.5px] text-faint">Layout preview. Scoring arrives with the logic pass, so this is the stored sample attempt, not this run.</p>
        <div className="mt-5 flex justify-center gap-2">
          <Button icon={RotateCcw} onClick={onRestart}>Try again</Button>
          <LinkButton to="/study" variant="primary">Done</LinkButton>
        </div>
      </div>

      <h2 className="mt-10 mb-3 text-[13px] font-semibold">Review</h2>
      <ol className="space-y-3">
        {quiz.questions.map((q, i) => {
          const r = sample?.responses[i]
          return (
            <li key={i} className="rounded-card border border-line bg-surface p-4">
              <div className="flex items-start gap-3">
                <span
                  className={cx(
                    'mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full',
                    r?.result === 'correct' && 'bg-[color-mix(in_oklab,var(--success)_16%,transparent)] text-success',
                    r?.result === 'incorrect' && 'bg-[color-mix(in_oklab,var(--danger)_16%,transparent)] text-danger',
                    (!r || r.result === 'skipped') && 'bg-raised text-faint',
                  )}
                  aria-label={r?.result ?? 'not answered'}
                >
                  {r?.result === 'correct' ? <Check className="size-3.5" /> : r?.result === 'incorrect' ? <X className="size-3.5" /> : <CircleSlash className="size-3.5" />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] leading-snug">
                    <span className="mr-1.5 text-faint num">{i + 1}.</span>
                    {q.prompt}
                  </p>
                  <div className="mt-2.5 space-y-1 text-[13px]">
                    {r && r.selectedIndex !== null && r.result === 'incorrect' && (
                      <p className="text-muted">
                        <span className="text-faint">Your answer:</span> <span className="text-danger">{q.options[r.selectedIndex]}</span>
                      </p>
                    )}
                    <p className="text-muted">
                      <span className="text-faint">Answer:</span> <span className="text-fg">{q.options[q.correct_index]}</span>
                    </p>
                  </div>
                  <p className="mt-2.5 rounded-inner bg-raised px-3 py-2 text-[12.5px] leading-relaxed text-muted">{q.explanation}</p>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </main>
  )
}
