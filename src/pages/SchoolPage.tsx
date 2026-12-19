import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { BookOpenCheck, CalendarClock, ListFilter, NotebookPen, Plus } from 'lucide-react'
import { Page } from '../components/layout/AppShell'
import { Badge, Button, Card, Checkbox, ClassDot, cx, EmptyState, LinkButton, PageHeader, RefreshButton, Segmented, SourceBadge, SubmissionChip, Switch, SyncLabel } from '../components/ui/primitives'
import { usePreview } from '../state/PreviewState'
import { useToday } from '../state/useToday'
import { assignments, schoolSync, tests } from '../data/school'
import { classById, classes } from '../data/classes'
import { fmt, isoDay, relativeDay, syncLabel } from '../lib/dates'
import type { Assignment } from '../types'

function useHashHighlight() {
  const { hash } = useLocation()
  const id = hash.slice(1)
  useEffect(() => {
    if (!id) return
    const el = document.getElementById(id)
    el?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }, [id])
  return id
}

function AssignmentRow({ a, done, onDone, overdue, highlight }: { a: Assignment; done: boolean; onDone: (v: boolean) => void; overdue?: boolean; highlight?: boolean }) {
  const c = classById(a.classId)
  return (
    <li
      id={a.id}
      className={cx(
        'flex items-start gap-3 px-pad py-2.5 transition-colors hover:bg-hover/50 sm:items-center',
        overdue && 'opacity-55',
        highlight && 'bg-[color-mix(in_oklab,var(--accent)_10%,transparent)]',
      )}
    >
      <span className="pt-0.5 sm:pt-0">
        <Checkbox checked={done} onChange={onDone} label={`Mark ${a.title} done`} />
      </span>
      <div className="min-w-0 flex-1">
        <p className={cx('text-[13.5px] leading-snug', done ? 'text-faint line-through decoration-faint' : 'text-fg')}>{a.title}</p>
        <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-[12px] text-muted">
          <ClassDot color={c.color} />
          {c.name}
          {a.notes && <span className="text-faint">· {a.notes}</span>}
        </p>
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5 sm:hidden">
          <SourceBadge source={a.source} />
          <SubmissionChip status={a.submission} />
        </div>
      </div>
      <div className="hidden w-[210px] shrink-0 items-center justify-end gap-1.5 sm:flex">
        <SourceBadge source={a.source} />
        <span className="flex w-[94px] justify-end">
          <SubmissionChip status={a.submission} />
        </span>
      </div>
      <span className={cx('w-16 shrink-0 text-right text-[12px] num', overdue ? 'text-danger' : 'text-muted')}>{fmt.time(a.due)}</span>
    </li>
  )
}

export default function SchoolPage() {
  const { today } = useToday()
  const { addedAssignments, setQuickAddOpen } = usePreview()
  const highlight = useHashHighlight()
  const all = useMemo(() => [...assignments, ...addedAssignments], [addedAssignments])
  const [done, setDone] = useState<Record<string, boolean>>({})
  const [status, setStatus] = useState<'open' | 'all' | 'done'>('open')
  const [classFilter, setClassFilter] = useState('all')
  const [showOverdue, setShowOverdue] = useState(false)

  const isDone = (a: Assignment) => done[a.id] ?? a.completed
  const matches = (a: Assignment) =>
    (classFilter === 'all' || a.classId === classFilter) &&
    (status === 'all' || (status === 'open' ? !isDone(a) : isDone(a)))

  const overdue = all.filter((a) => isoDay(a.due) < today && !isDone(a) && (classFilter === 'all' || a.classId === classFilter))
  const upcoming = all.filter((a) => isoDay(a.due) >= today && matches(a)).sort((a, b) => a.due.localeCompare(b.due))
  const groups = useMemo(() => {
    const m = new Map<string, Assignment[]>()
    upcoming.forEach((a) => m.set(isoDay(a.due), [...(m.get(isoDay(a.due)) ?? []), a]))
    return [...m.entries()]
  }, [upcoming])
  const upcomingTests = tests.filter((t) => isoDay(t.date) >= today && (classFilter === 'all' || t.classId === classFilter)).sort((a, b) => a.date.localeCompare(b.date))

  return (
    <Page>
      <PageHeader
        title="School"
        subtitle={
          <span className="inline-flex items-center gap-2">
            <SyncLabel text={`Last synced ${syncLabel(schoolSync.source, schoolSync.syncedAt, '2027-01-04')}`} />
          </span>
        }
        actions={
          <>
            <RefreshButton label="Sync Schoology" />
            <Button variant="primary" icon={Plus} onClick={() => setQuickAddOpen(true)}>Add item</Button>
          </>
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Segmented
          label="Status"
          value={status}
          onChange={setStatus}
          options={[
            { value: 'open', label: 'Open' },
            { value: 'all', label: 'All' },
            { value: 'done', label: 'Done' },
          ]}
        />
        <label className="relative">
          <ListFilter className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-faint" />
          <select value={classFilter} onChange={(e) => setClassFilter(e.target.value)} className="field h-8 w-auto py-0 pr-7 pl-8 text-[12.5px]" aria-label="Class">
            <option value="all">All classes</option>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </label>
        <label className="ml-auto flex items-center gap-2 text-[12.5px] text-muted">
          Show overdue <span className="text-faint num">({overdue.length})</span>
          <Switch checked={showOverdue} onChange={setShowOverdue} label="Show overdue" />
        </label>
      </div>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-5">
          {showOverdue && overdue.length > 0 && (
            <Card>
              <div className="flex items-center gap-2 px-pad pt-pad pb-1">
                <h2 className="text-[12px] font-medium text-muted">Overdue</h2>
                <span className="text-[11px] text-faint">Older items are dimmed, not deleted</span>
              </div>
              <ul className="divide-y divide-line pb-1">
                {overdue.map((a) => (
                  <AssignmentRow key={a.id} a={a} overdue done={isDone(a)} onDone={(v) => setDone((d) => ({ ...d, [a.id]: v }))} highlight={highlight === a.id} />
                ))}
              </ul>
            </Card>
          )}

          <Card>
            <div className="flex items-center gap-2 px-pad pt-pad pb-1">
              <h2 className="text-[12px] font-medium text-muted">Homework</h2>
              <span className="ml-auto text-[11px] text-faint num">{upcoming.length} items</span>
            </div>
            {groups.length === 0 ? (
              <EmptyState
                icon={BookOpenCheck}
                title={status === 'done' ? 'Nothing checked off yet' : 'All caught up'}
                body={status === 'done' ? 'Items you check off show here.' : 'Nothing open for this filter.'}
              />
            ) : (
              groups.map(([day, list]) => (
                <section key={day}>
                  <h3 className="sticky top-0 z-10 flex items-baseline gap-2 border-t border-line bg-surface/95 px-pad pt-3 pb-1.5 backdrop-blur first:border-t-0">
                    <span className="text-[12.5px] font-semibold">{relativeDay(day, today)}</span>
                    {relativeDay(day, today) !== fmt.medium(day) && <span className="text-[11.5px] text-faint">{fmt.medium(day)}</span>}
                    <span className="ml-auto text-[11px] text-faint num">{list.length}</span>
                  </h3>
                  <ul className="divide-y divide-line/60">
                    {list.map((a) => (
                      <AssignmentRow key={a.id} a={a} done={isDone(a)} onDone={(v) => setDone((d) => ({ ...d, [a.id]: v }))} highlight={highlight === a.id} />
                    ))}
                  </ul>
                </section>
              ))
            )}
          </Card>
        </div>

        <Card>
          <div className="flex items-center gap-2 px-pad pt-pad pb-2">
            <h2 className="text-[12px] font-medium text-muted">Tests & quizzes</h2>
          </div>
          {upcomingTests.length === 0 ? (
            <EmptyState compact icon={CalendarClock} title="No tests coming up" body="When Schoology or Muse adds one, it shows here." />
          ) : (
            <ul className="divide-y divide-line">
              {upcomingTests.map((t) => {
                const c = classById(t.classId)
                const isToday = isoDay(t.date) === today
                return (
                  <li key={t.id} id={t.id} className={cx('px-pad py-3.5', highlight === t.id && 'bg-[color-mix(in_oklab,var(--accent)_10%,transparent)]')}>
                    <div className="flex items-center gap-2">
                      {isToday ? <Badge tone="accent">Today</Badge> : <span className="text-[12px] font-medium text-muted">{relativeDay(t.date, today)}</span>}
                      <span className="text-[11.5px] text-faint num">{relativeDay(t.date, today) !== fmt.medium(t.date) && `${fmt.medium(t.date)} · `}{fmt.time(t.date)}</span>
                      <span className="ml-auto"><SourceBadge source={t.source} /></span>
                    </div>
                    <p className="mt-1.5 text-[13.5px] font-medium leading-snug">{t.title}</p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-[12px] text-muted">
                      <ClassDot color={c.color} /> {c.name}
                    </p>
                    <p className="mt-1.5 text-[11.5px] text-faint">{t.topics.join(' · ')}</p>
                    {t.quizId && (
                      <LinkButton to={`/study/${t.quizId}/take`} size="sm" variant={isToday ? 'primary' : 'secondary'} icon={NotebookPen} className="mt-3">
                        Study now
                      </LinkButton>
                    )}
                  </li>
                )
              })}
            </ul>
          )}
        </Card>
      </div>
    </Page>
  )
}
