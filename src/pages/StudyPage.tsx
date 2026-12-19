import { useState } from 'react'
import { ArrowUpRight, ChevronRight, History, NotebookPen, Play, ShieldCheck, Sparkles } from 'lucide-react'
import { Page } from '../components/layout/AppShell'
import { Badge, Card, CardHeader, ClassDot, cx, EmptyState, ExternalLink, Field, LinkButton, Modal, PageHeader, PreviewNote, Switch } from '../components/ui/primitives'
import { Sparkline } from '../components/ui/Sparkline'
import { attempts, quizzes } from '../data/quizzes'
import { classById } from '../data/classes'
import { links } from '../data/links'
import { fmt } from '../lib/dates'
import { formatDuration, integritySummary } from '../lib/study'
import type { Quiz, QuizStrictness } from '../types'

function scoreTone(p: number) {
  return p >= 85 ? 'text-success' : p >= 70 ? 'text-fg' : 'text-warning'
}

function StrictnessEditor({ value, onChange }: { value: QuizStrictness; onChange: (v: QuizStrictness) => void }) {
  const num = (k: 'warn_at_events' | 'auto_submit_at_events', label: string, hint: string) => (
    <Field label={label} hint={hint}>
      <input
        type="number"
        min={0}
        max={20}
        className="field w-24 num"
        value={value[k]}
        onChange={(e) => onChange({ ...value, [k]: Number(e.target.value) })}
      />
    </Field>
  )
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        {num('warn_at_events', 'Warn after', 'Focus events')}
        {num('auto_submit_at_events', 'Auto-submit after', 'Focus events')}
      </div>
      {(
        [
          ['one_at_a_time', 'One question at a time'],
          ['allow_back', 'Allow going back'],
        ] as const
      ).map(([k, label]) => (
        <div key={k} className="flex items-center justify-between rounded-inner border border-line px-3 py-2.5 text-[13px]">
          {label}
          <Switch checked={value[k]} onChange={(v) => onChange({ ...value, [k]: v })} label={label} />
        </div>
      ))}
      <PreviewNote>Shown for setup only. Nothing is enforced yet.</PreviewNote>
    </div>
  )
}

function QuizDetail({ quiz, onClose }: { quiz: Quiz | null; onClose: () => void }) {
  const [strict, setStrict] = useState<Record<string, QuizStrictness>>({})
  if (!quiz) return null
  const s = strict[quiz.id] ?? quiz.strictness
  const history = attempts.filter((a) => a.quizId === quiz.id)
  return (
    <Modal
      open={!!quiz}
      onClose={onClose}
      side
      title={quiz.title}
      footer={
        <LinkButton to={`/study/${quiz.id}/take`} variant="primary" icon={Play} className="w-full sm:w-auto">
          Start practice
        </LinkButton>
      }
    >
      <div className="space-y-6">
        <div>
          <p className="flex items-center gap-1.5 text-[12.5px] text-muted">
            <ClassDot color={classById(quiz.classId).color} /> {quiz.subject}
          </p>
          <p className="mt-1 text-[12.5px] text-faint">
            {quiz.questions.length} questions · made by {quiz.createdBy}
          </p>
        </div>
        <section>
          <h3 className="mb-3 flex items-center gap-1.5 text-[12px] font-medium text-muted"><ShieldCheck className="size-3.5" /> Strictness</h3>
          <StrictnessEditor value={s} onChange={(v) => setStrict((x) => ({ ...x, [quiz.id]: v }))} />
        </section>
        <section>
          <h3 className="mb-2 text-[12px] font-medium text-muted">Attempts</h3>
          {history.length === 0 ? (
            <p className="text-[12.5px] text-faint">No attempts yet.</p>
          ) : (
            <ul className="divide-y divide-line rounded-inner border border-line">
              {history.map((a) => (
                <li key={a.id} className="flex items-center gap-3 px-3 py-2.5">
                  <span className={cx('w-11 text-[15px] font-semibold num', scoreTone(a.scorePercent))}>{a.scorePercent}%</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12.5px]">{fmt.medium(a.date)} · {fmt.time(a.date)}</span>
                    <span className="block text-[11.5px] text-faint">{integritySummary(a.integrity)}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section>
          <h3 className="mb-2 text-[12px] font-medium text-muted">Questions</h3>
          <ol className="space-y-2">
            {quiz.questions.map((q, i) => (
              <li key={i} className="flex gap-2.5 text-[12.5px]">
                <span className="w-4 shrink-0 text-right text-faint num">{i + 1}</span>
                <span className="text-muted">{q.prompt}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </Modal>
  )
}

export default function StudyPage() {
  const [open, setOpen] = useState<Quiz | null>(null)
  const library = quizzes.filter((q) => q.status === 'published')
  const pending = quizzes.filter((q) => q.status === 'pending-approval')
  const lincgo = links.find((l) => l.id === 'l-lincgo')
  const knowt = links.find((l) => l.id === 'l-knowt')
  const history = [...attempts].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <Page>
      <PageHeader
        title="Study"
        subtitle="Practice tests only. Real schoolwork stays in Schoology."
        actions={
          <>
            {knowt?.url && (
              <ExternalLink href={knowt.url} className="inline-flex h-9 items-center gap-1.5 rounded-inner border border-line-strong bg-raised px-3.5 text-[13px] font-medium hover:bg-hover">
                Knowt <ArrowUpRight className="size-3.5 text-faint" />
              </ExternalLink>
            )}
            {lincgo?.url && (
              <ExternalLink href={lincgo.url} className="inline-flex h-9 items-center gap-1.5 rounded-inner border border-line-strong bg-raised px-3.5 text-[13px] font-medium hover:bg-hover">
                Lincgo <ArrowUpRight className="size-3.5 text-faint" />
              </ExternalLink>
            )}
          </>
        }
      />

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
        <Card>
          <CardHeader title="Quiz library" action={<span className="text-[11px] text-faint">{library.length} quizzes</span>} />
          {library.length === 0 ? (
            <EmptyState icon={NotebookPen} title="No practice quizzes yet" body="Muse drafts quizzes before tests. Approve them in Assistant and they land here." />
          ) : (
            <ul className="divide-y divide-line">
              {library.map((q) => {
                const att = attempts.filter((a) => a.quizId === q.id).sort((a, b) => a.date.localeCompare(b.date))
                const last = att[att.length - 1]
                const c = classById(q.classId)
                return (
                  <li key={q.id}>
                    <button onClick={() => setOpen(q)} className="flex w-full items-center gap-4 px-pad py-3.5 text-left transition-colors hover:bg-hover/50">
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-1.5 text-[11.5px] text-muted">
                          <ClassDot color={c.color} className="size-1.5" /> {q.subject}
                        </span>
                        <span className="mt-0.5 block text-[14px] font-medium leading-snug">{q.title}</span>
                        <span className="mt-0.5 block text-[11.5px] text-faint num">
                          {q.questions.length} questions{last ? ` · last ${fmt.medium(last.date)}` : ' · not tried yet'}
                        </span>
                      </span>
                      <Sparkline values={att.map((a) => a.scorePercent)} className="hidden sm:block" />
                      <span className="w-12 text-right">
                        {last ? <span className={cx('text-[16px] font-semibold num', scoreTone(last.scorePercent))}>{last.scorePercent}%</span> : <span className="text-faint">—</span>}
                      </span>
                      <ChevronRight className="size-4 text-faint" />
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
          {pending.length > 0 && (
            <div className="flex items-center gap-2 border-t border-line px-pad py-3 text-[12px] text-muted">
              <Sparkles className="size-3.5 text-accent" />
              {pending.length} quizzes from Muse are waiting for your approval in
              <LinkButton to="/assistant" size="sm" variant="ghost" className="-ml-1.5 px-1.5 text-fg">Assistant</LinkButton>
            </div>
          )}
        </Card>

        <Card>
          <CardHeader title="Attempt history" action={<History className="size-3.5 text-faint" />} />
          {history.length === 0 ? (
            <EmptyState compact icon={History} title="No attempts yet" />
          ) : (
            <ul className="divide-y divide-line pb-1">
              {history.map((a) => {
                const q = quizzes.find((x) => x.id === a.quizId)!
                return (
                  <li key={a.id} className="flex items-start gap-3 px-pad py-3">
                    <span className={cx('w-11 pt-px text-[15px] font-semibold num', scoreTone(a.scorePercent))}>{a.scorePercent}%</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[12.5px]">{q.title}</span>
                      <span className="block text-[11.5px] text-faint num">
                        {fmt.medium(a.date)} · {formatDuration(a.durationSeconds)}
                      </span>
                      <span className="mt-1 inline-flex">
                        <Badge tone={a.integrity.length >= q.strictness.warn_at_events ? 'warning' : 'neutral'}>{integritySummary(a.integrity)}</Badge>
                      </span>
                    </span>
                  </li>
                )
              })}
            </ul>
          )}
          <p className="border-t border-line px-pad py-3 text-[11px] text-faint">Integrity events are sample data. Nothing is tracked yet.</p>
        </Card>
      </div>

      <QuizDetail quiz={open} onClose={() => setOpen(null)} />
    </Page>
  )
}
