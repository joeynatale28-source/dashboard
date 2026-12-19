import { useMemo, useState } from 'react'
import { AlertTriangle, Check, CheckCircle2, CircleAlert, Copy, Eye, EyeOff, Inbox, KeyRound, ScrollText, Search, Sparkles, X } from 'lucide-react'
import { Page } from '../components/layout/AppShell'
import { Badge, Button, Card, CardHeader, ClassDot, cx, EmptyState, PageHeader, PreviewNote, Segmented, Switch, Tabs, useFlash } from '../components/ui/primitives'
import { apiKeys, auditLog, dailyMessages, MUSE_NAME, syncStatuses } from '../data/muse'
import { quizzes } from '../data/quizzes'
import { classById } from '../data/classes'
import { fmt, isoDay } from '../lib/dates'
import type { AuditEntry, SyncStatus } from '../types'

function MuseAvatar({ size = 44 }: { size?: number }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full border border-line-strong bg-[radial-gradient(circle_at_30%_30%,color-mix(in_oklab,var(--accent)_45%,transparent),transparent_70%)] text-fg"
      style={{ width: size, height: size }}
      aria-label={`${MUSE_NAME} avatar`}
    >
      <Sparkles className="size-[45%]" />
    </span>
  )
}

const when = (iso: string) => (isoDay(iso) === '2027-01-04' ? `Today ${fmt.time(iso)}` : `${fmt.monthDay(iso)}, ${fmt.time(iso)}`)

function SyncCard({ s }: { s: SyncStatus }) {
  const Icon = s.state === 'ok' ? CheckCircle2 : s.state === 'warning' ? AlertTriangle : CircleAlert
  return (
    <div className={cx('rounded-card border bg-surface p-pad', s.state === 'error' ? 'border-[color-mix(in_oklab,var(--danger)_40%,var(--border))]' : 'border-line')}>
      <div className="flex items-center gap-2">
        <Icon className={cx('size-4', s.state === 'ok' && 'text-success', s.state === 'warning' && 'text-warning', s.state === 'error' && 'text-danger')} />
        <span className="text-[13px] font-medium">{s.source === 'Muse push' ? 'Last Muse push' : `${s.source} sync`}</span>
        <span className="ml-auto text-[11px] text-faint">{s.state === 'ok' ? 'Healthy' : s.state === 'warning' ? 'Check' : 'Failed'}</span>
      </div>
      <p className="mt-2 text-[20px] font-semibold tracking-tight num">{when(s.lastRun)}</p>
      <p className={cx('mt-0.5 text-[12px]', s.state === 'error' ? 'text-danger' : 'text-muted')}>{s.detail}</p>
      <p className="mt-2 text-[11px] text-faint">
        {s.nextRun ? `Next ${when(s.nextRun)}` : 'No run scheduled'} · {s.itemsChanged} changed
      </p>
    </div>
  )
}

function WelcomeEditor() {
  const [tab, setTab] = useState<'today' | 'tomorrow'>('today')
  const [drafts, setDrafts] = useState({ today: dailyMessages[0].body, tomorrow: dailyMessages[1].body })
  const [saved, flash] = useFlash()
  const msg = tab === 'today' ? dailyMessages[0] : dailyMessages[1]
  return (
    <Card>
      <CardHeader title="Daily welcome message" action={<Segmented size="sm" label="Day" value={tab} onChange={setTab} options={[{ value: 'today', label: 'Today' }, { value: 'tomorrow', label: 'Tomorrow' }]} />} />
      <div className="grid gap-4 px-pad pb-pad md:grid-cols-2">
        <div>
          <textarea
            value={drafts[tab]}
            onChange={(e) => setDrafts((d) => ({ ...d, [tab]: e.target.value }))}
            className="field min-h-[150px] resize-y leading-relaxed"
            aria-label="Welcome message"
          />
          <div className="mt-2 flex items-center gap-2">
            <span className="text-[11px] text-faint num">{drafts[tab].length} characters · {fmt.medium(msg.date)}</span>
            <span className="flex-1" />
            <Button size="sm" variant="ghost" onClick={() => setDrafts((d) => ({ ...d, [tab]: msg.body }))}>Reset</Button>
            <Button size="sm" variant="primary" icon={saved ? Check : undefined} onClick={flash}>{saved ? 'Looks good' : tab === 'today' ? 'Update' : 'Schedule'}</Button>
          </div>
        </div>
        <div>
          <p className="mb-2 text-[11px] font-medium text-faint">Preview on Home</p>
          <div className="flex items-start gap-3 rounded-card border border-line bg-bg px-pad py-3">
            <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-line-strong text-accent">
              <Sparkles className="size-3.5" />
            </span>
            <p className="text-[13px] leading-relaxed whitespace-pre-wrap">{drafts[tab] || <span className="text-faint">Empty messages hide the card on Home.</span>}</p>
          </div>
          <p className="mt-2 text-[11px] text-faint">{msg.publishedAt ? `Published ${when(msg.publishedAt)}` : 'Not published yet. Goes out at 6:00 AM.'}</p>
        </div>
      </div>
    </Card>
  )
}

function PendingApprovals() {
  const pending = quizzes.filter((q) => q.status === 'pending-approval')
  const [decided, setDecided] = useState<Record<string, 'approved' | 'rejected'>>({})
  const open = pending.filter((q) => !decided[q.id])
  return (
    <Card>
      <CardHeader title="Waiting for your approval" action={<span className="text-[11px] text-faint num">{open.length} pending</span>} />
      {pending.length === 0 ? (
        <EmptyState compact icon={Inbox} title="Nothing waiting" />
      ) : (
        <ul className="divide-y divide-line">
          {pending.map((q) => {
            const d = decided[q.id]
            const c = classById(q.classId)
            return (
              <li key={q.id} className={cx('flex flex-wrap items-center gap-3 px-pad py-3 transition-opacity', d && 'opacity-60')}>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5 text-[11.5px] text-muted"><ClassDot color={c.color} className="size-1.5" /> {q.subject}</span>
                  <span className="block text-[13.5px] font-medium">{q.title}</span>
                  <span className="block text-[11.5px] text-faint">Quiz draft · {q.questions.length} question{q.questions.length === 1 ? '' : 's'} · from {MUSE_NAME}</span>
                </span>
                {d ? (
                  <span className="flex items-center gap-2">
                    <Badge tone={d === 'approved' ? 'success' : 'neutral'}>{d === 'approved' ? 'Approved' : 'Rejected'}</Badge>
                    <Button size="sm" variant="ghost" onClick={() => setDecided((x) => { const n = { ...x }; delete n[q.id]; return n })}>Undo</Button>
                  </span>
                ) : (
                  <span className="flex gap-1.5">
                    <Button size="sm" variant="ghost" icon={X} onClick={() => setDecided((x) => ({ ...x, [q.id]: 'rejected' }))}>Reject</Button>
                    <Button size="sm" variant="primary" icon={Check} onClick={() => setDecided((x) => ({ ...x, [q.id]: 'approved' }))}>Approve</Button>
                  </span>
                )}
              </li>
            )
          })}
        </ul>
      )}
      {pending.length > 0 && open.length === 0 && <p className="border-t border-line px-pad py-2.5 text-[11.5px] text-faint">All caught up. Decisions here are a preview and aren’t saved.</p>}
    </Card>
  )
}

function AuditLog() {
  const [actor, setActor] = useState<'all' | AuditEntry['actor']>('all')
  const [q, setQ] = useState('')
  const rows = useMemo(
    () => auditLog.filter((e) => (actor === 'all' || e.actor === actor) && `${e.action} ${e.target}`.toLowerCase().includes(q.toLowerCase())),
    [actor, q],
  )
  return (
    <Card>
      <CardHeader title="Audit log" />
      <div className="flex flex-wrap items-center gap-2 px-pad pb-3">
        <Segmented size="sm" label="Actor" value={actor} onChange={setActor} options={[{ value: 'all', label: 'All' }, { value: 'Muse', label: 'Muse' }, { value: 'Joey', label: 'Joey' }, { value: 'System', label: 'System' }]} />
        <label className="relative ml-auto w-full sm:w-56">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-faint" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter" className="field h-8 py-0 pl-8 text-[12.5px]" aria-label="Filter audit log" />
        </label>
      </div>
      {rows.length === 0 ? (
        <EmptyState compact icon={ScrollText} title="No entries match" body="Try another actor or clear the filter." />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-[12.5px]">
            <thead>
              <tr className="border-y border-line text-[11px] text-faint">
                <th className="py-2 pl-pad text-left font-medium">Actor</th>
                <th className="py-2 text-left font-medium">Action</th>
                <th className="py-2 text-left font-medium">Target</th>
                <th className="py-2 pr-pad text-right font-medium">Time</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((e) => (
                <tr key={e.id} className="border-b border-line/70 last:border-b-0 hover:bg-hover/40">
                  <td className="py-2 pl-pad"><Badge tone={e.actor === 'Muse' ? 'accent' : 'neutral'}>{e.actor}</Badge></td>
                  <td className="py-2">{e.action}</td>
                  <td className="max-w-[260px] truncate py-2 text-muted">{e.target}</td>
                  <td className="py-2 pr-pad text-right whitespace-nowrap text-faint num">{when(e.at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  )
}

function KeysSection() {
  const key = apiKeys[0]
  const [perms, setPerms] = useState(key.permissions)
  const [reveal, setReveal] = useState(false)
  const [copied, flash] = useFlash()
  return (
    <Card>
      <CardHeader title="MCP / API access" action={<KeyRound className="size-3.5 text-faint" />} />
      <div className="px-pad pb-pad">
        <div className="flex flex-wrap items-center gap-3 rounded-inner border border-line bg-raised px-3 py-2.5">
          <span className="min-w-0 flex-1">
            <span className="block text-[13px] font-medium">{key.label}</span>
            <span className="block truncate font-mono text-[12px] text-muted">{reveal ? 'sample key, not a real credential' : key.masked}</span>
          </span>
          <button onClick={() => setReveal(!reveal)} className="inline-flex size-8 items-center justify-center rounded-inner text-muted hover:bg-hover hover:text-fg" aria-label={reveal ? 'Hide key' : 'Show key'}>
            {reveal ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
          <button onClick={flash} className="inline-flex size-8 items-center justify-center rounded-inner text-muted hover:bg-hover hover:text-fg" aria-label="Copy key">
            {copied ? <Check className="size-4 text-success" /> : <Copy className="size-4" />}
          </button>
        </div>
        <p className="mt-2 text-[11px] text-faint">Created {fmt.monthDayYear(key.createdAt)} · last used {when(key.lastUsed)}</p>
        <ul className="mt-4 divide-y divide-line rounded-inner border border-line">
          {perms.map((p, i) => (
            <li key={p.key} className="flex items-center gap-3 px-3 py-2.5">
              <span className="min-w-0 flex-1">
                <span className="block text-[13px]">{p.label}</span>
                <span className="block font-mono text-[11px] text-faint">{p.key}</span>
              </span>
              <Switch checked={p.enabled} onChange={(v) => setPerms(perms.map((x, j) => (j === i ? { ...x, enabled: v } : x)))} label={p.label} />
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-center gap-2">
          <PreviewNote>No real keys exist yet.</PreviewNote>
          <span className="flex-1" />
          <Button size="sm" variant="danger" disabled>Revoke</Button>
          <Button size="sm" disabled>New key</Button>
        </div>
      </div>
    </Card>
  )
}

export default function AssistantPage() {
  const [tab, setTab] = useState<'overview' | 'log' | 'access'>('overview')
  return (
    <Page>
      <PageHeader title="Assistant" subtitle="What Muse wrote, synced, and is waiting on." />
      <div className="mb-6 flex items-center gap-4 rounded-card border border-line bg-surface p-pad">
        <MuseAvatar />
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-semibold">{MUSE_NAME}</p>
          <p className="text-[12.5px] text-muted">Your assistant. Reads Schoology and your calendar, writes the morning message, drafts practice quizzes.</p>
        </div>
        <Badge tone="success" className="hidden sm:inline-flex">Active</Badge>
      </div>

      <Tabs value={tab} onChange={setTab} tabs={[{ value: 'overview', label: 'Overview' }, { value: 'log', label: 'Audit log' }, { value: 'access', label: 'Access' }]} />
      <div className="mt-5 space-y-5">
        {tab === 'overview' && (
          <>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {syncStatuses.filter((s) => s.source !== 'SwimRVA').map((s) => <SyncCard key={s.source} s={s} />)}
            </div>
            <WelcomeEditor />
            <PendingApprovals />
          </>
        )}
        {tab === 'log' && <AuditLog />}
        {tab === 'access' && <KeysSection />}
      </div>
    </Page>
  )
}
