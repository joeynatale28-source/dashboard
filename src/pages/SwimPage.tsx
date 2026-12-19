import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ChevronDown, MapPin, Waves } from 'lucide-react'
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Page } from '../components/layout/AppShell'
import { Badge, Card, CardHeader, cx, EmptyState, ExternalLink, PageHeader, Segmented, SyncLabel } from '../components/ui/primitives'
import { Sparkline } from '../components/ui/Sparkline'
import { useToday } from '../state/useToday'
import { bestTimes, meets, results, swimSync, TEAM } from '../data/swim'
import { links } from '../data/links'
import { daysBetween, fmt, syncLabel } from '../lib/dates'
import { formatDrop, formatSwimTime, ordinal } from '../lib/swim'
import type { Meet, SwimEvent } from '../types'

const EVENTS: SwimEvent[] = ['50 Free', '50 Back', '50 Fly', '100 Free']

function NextMeetHero({ meet }: { meet: Meet }) {
  const { today } = useToday()
  return (
    <Card className="overflow-hidden">
      <div className="grid gap-6 p-5 md:grid-cols-[1fr_auto] md:p-6">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Badge tone="accent">Next meet</Badge>
            <span className="text-[12px] text-muted">in {daysBetween(today, meet.date)} days</span>
          </div>
          <h2 className="mt-3 text-[22px] font-semibold tracking-tight">{meet.name}</h2>
          <p className="mt-1 text-[13px] text-muted">
            {fmt.long(meet.date)} · {meet.session}
          </p>
          <p className="mt-2 flex items-center gap-1.5 text-[13px]">
            <MapPin className="size-4 text-faint" /> {meet.venue}
          </p>
          <ul className="mt-4 space-y-1.5 text-[12.5px] text-muted">
            {meet.notes.map((n) => (
              <li key={n} className="flex gap-2">
                <span className="mt-[7px] size-1 shrink-0 rounded-full bg-faint" />
                {n}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-3 md:w-[300px]">
          <div className="rounded-card border border-line-strong bg-raised px-4 py-3.5">
            <p className="text-[11px] font-medium uppercase tracking-wide text-faint">Warm-up</p>
            <p className="mt-0.5 text-[34px] leading-none font-semibold tracking-tight num">{meet.warmUp}</p>
            <p className="mt-1.5 text-[12.5px] text-muted">{meet.arrival}</p>
          </div>
          <table className="w-full text-[12.5px]">
            <thead>
              <tr className="text-[11px] text-faint">
                <th className="pb-1 text-left font-medium">Event</th>
                <th className="pb-1 text-left font-medium">#</th>
                <th className="pb-1 text-left font-medium">Heat/Lane</th>
                <th className="pb-1 text-right font-medium">Seed</th>
              </tr>
            </thead>
            <tbody>
              {meet.events.map((e) => (
                <tr key={e.event} className="border-t border-line">
                  <td className="py-1.5">{e.event}</td>
                  <td className="py-1.5 text-muted num">{e.eventNumber}</td>
                  <td className="py-1.5 text-muted num">{e.heat ? `${e.heat} / ${e.lane}` : '—'}</td>
                  <td className="py-1.5 text-right num">{e.seedTime ? formatSwimTime(e.seedTime, e.seedApproximate) : 'NT'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Card>
  )
}

function MeetRow({ meet, open, onToggle }: { meet: Meet; open: boolean; onToggle: () => void }) {
  const res = results.filter((r) => r.meetId === meet.id)
  return (
    <li id={meet.id} className="border-t border-line first:border-t-0">
      <button onClick={onToggle} aria-expanded={open} className="flex w-full items-center gap-3 px-pad py-3 text-left hover:bg-hover/50">
        <span className="w-12 shrink-0 text-center">
          <span className="block text-[10px] font-semibold uppercase text-faint">{fmt.monthDay(meet.date).split(' ')[0]}</span>
          <span className="block text-[16px] leading-tight font-semibold num">{fmt.dayNum(meet.date)}</span>
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[13.5px] font-medium">{meet.name}</span>
          <span className="block text-[12px] text-muted">
            {meet.venue} · Warm-up {meet.warmUp}
            {meet.date < '2025' && ' · 2024'}
          </span>
        </span>
        <span className="hidden text-[12px] text-faint sm:inline">{meet.status === 'past' ? `${res.length} swims` : `${meet.events.length} events`}</span>
        <ChevronDown className={cx('size-4 text-faint transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <div className="fade-in px-pad pb-4 sm:pl-[calc(var(--pad)+3.75rem)]">
          <p className="mb-2 text-[12px] text-muted">{meet.session} · {meet.arrival}</p>
          {meet.status === 'past' ? (
            res.length === 0 ? (
              <p className="text-[12px] text-faint">No results posted.</p>
            ) : (
              <table className="w-full max-w-md text-[12.5px]">
                <tbody>
                  {res.map((r) => {
                    const best = bestTimes.find((b) => b.event === r.event)
                    const isBest = best?.meetId === meet.id
                    return (
                      <tr key={r.id} className="border-t border-line first:border-t-0">
                        <td className="py-1.5">{r.event}</td>
                        <td className="py-1.5 text-right font-medium num">{formatSwimTime(r.time, r.approximate)}</td>
                        <td className="py-1.5 pl-3 text-muted num">{r.place ? `${ordinal(r.place)} place` : ''}</td>
                        <td className="py-1.5 text-right">{isBest && <Badge tone="success">Best</Badge>}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            )
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {meet.events.map((e) => (
                <span key={e.event} className="rounded-full border border-line-strong px-2 py-0.5 text-[12px]">
                  {e.event} <span className="text-faint num">#{e.eventNumber}</span>
                </span>
              ))}
            </div>
          )}
          {meet.notes.length > 0 && <p className="mt-2 text-[12px] text-faint">{meet.notes.join(' ')}</p>}
        </div>
      )}
    </li>
  )
}

function ProgressionChart() {
  const [event, setEvent] = useState<SwimEvent>('50 Free')
  const data = results
    .filter((r) => r.event === event)
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((r) => ({ label: fmt.monthDay(r.date) + (r.date < '2025' ? " '24" : ''), time: r.time, approx: r.approximate }))
  return (
    <Card>
      <CardHeader
        title="Time progression"
        action={<Segmented size="sm" label="Event" value={event} onChange={setEvent} options={EVENTS.map((e) => ({ value: e, label: e }))} />}
      />
      <div className="h-[240px] px-2 pb-2">
        {data.length < 2 ? (
          <EmptyState compact icon={Waves} title="Not enough swims yet" body="A line appears after two results." />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 10, right: 24, bottom: 0, left: -4 }}>
              <CartesianGrid vertical={false} stroke="var(--border)" />
              <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: 'var(--text-faint)', fontSize: 11 }} />
              <YAxis
                reversed
                domain={['dataMin - 1', 'dataMax + 1']}
                tickLine={false}
                axisLine={false}
                width={48}
                tick={{ fill: 'var(--text-faint)', fontSize: 11 }}
                tickFormatter={(v: number) => formatSwimTime(Math.round(v * 10) / 10)}
              />
              <Tooltip
                cursor={{ stroke: 'var(--border-strong)' }}
                contentStyle={{ background: 'var(--surface-raised)', border: '1px solid var(--border-strong)', borderRadius: 8, fontSize: 12 }}
                labelStyle={{ color: 'var(--text-muted)' }}
                itemStyle={{ color: 'var(--text)' }}
                formatter={(v, _n, p) => [formatSwimTime(Number(v), (p.payload as { approx?: boolean }).approx), event]}
              />
              <Line type="monotone" dataKey="time" stroke="var(--accent)" strokeWidth={2} dot={{ r: 4, fill: 'var(--accent)', stroke: 'var(--surface)', strokeWidth: 2 }} activeDot={{ r: 5 }} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
      <p className="px-pad pb-pad text-[11.5px] text-faint">Lower is faster, so the line climbs as you drop time.</p>
    </Card>
  )
}

export default function SwimPage() {
  const upcoming = meets.filter((m) => m.status === 'upcoming').sort((a, b) => a.date.localeCompare(b.date))
  const past = meets.filter((m) => m.status === 'past').sort((a, b) => b.date.localeCompare(a.date))
  const { hash } = useLocation()
  const [openId, setOpenId] = useState<string | null>(past[0]?.id ?? null)
  useEffect(() => {
    const id = hash.slice(1)
    if (id && meets.some((m) => m.id === id)) {
      setOpenId(id)
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 50)
    }
  }, [hash])
  const swimAhead = links.find((l) => l.id === 'l-swimahead')

  return (
    <Page>
      <PageHeader
        title="Swim"
        subtitle={
          <span className="inline-flex flex-wrap items-center gap-x-2">
            {TEAM} <span className="text-faint">·</span> <SyncLabel state="warning" text={syncLabel(swimSync.source, swimSync.syncedAt, '2027-01-04')} />
          </span>
        }
        actions={
          swimAhead?.url && (
            <ExternalLink href={swimAhead.url} className="inline-flex h-9 items-center gap-1.5 rounded-inner border border-line-strong bg-raised px-3.5 text-[13px] font-medium hover:bg-hover">
              Deep stats in Swim Ahead
            </ExternalLink>
          )
        }
      />

      <div className="space-y-5">
        {upcoming[0] ? <NextMeetHero meet={upcoming[0]} /> : <Card><EmptyState icon={Waves} title="No meets on the schedule" body="When the next meet is entered, it shows up here." /></Card>}

        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <Card>
            <CardHeader title="Best times" />
            <div className="overflow-x-auto">
              <table className="w-full min-w-[460px] text-[13px]">
                <thead>
                  <tr className="border-b border-line text-[11px] text-faint">
                    <th className="py-2 pl-pad text-left font-medium">Event</th>
                    <th className="py-2 pr-2 pl-3 text-right font-medium">Best</th>
                    <th className="py-2 pl-4 text-left font-medium">Date</th>
                    <th className="py-2 text-left font-medium">Meet</th>
                    <th className="py-2 text-right font-medium">Drop</th>
                    <th className="py-2 pr-pad text-right font-medium">Trend</th>
                  </tr>
                </thead>
                <tbody>
                  {bestTimes.map((b) => {
                    const m = meets.find((x) => x.id === b.meetId)
                    const series = results.filter((r) => r.event === b.event).sort((x, y) => x.date.localeCompare(y.date)).map((r) => r.time)
                    return (
                      <tr key={b.event} className="border-t border-line first:border-t-0">
                        <td className="py-2.5 pl-pad whitespace-nowrap">{b.event}</td>
                        <td className="py-2.5 pr-2 pl-3 text-right font-semibold num">{formatSwimTime(b.time, b.approximate)}</td>
                        <td className="py-2.5 pl-4 text-muted num whitespace-nowrap">{fmt.monthDayYear(b.date)}</td>
                        <td className="max-w-[140px] truncate py-2.5 text-muted">{m?.name}</td>
                        <td className="py-2.5 pl-2 text-right text-success num whitespace-nowrap">{formatDrop(b.time, b.previous, b.approximate)}</td>
                        <td className="py-2.5 pr-pad text-right"><Sparkline values={series} invert className="ml-auto" /></td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
            <p className="px-pad pt-1 pb-pad text-[11.5px] text-faint">100 Free ~1:19 is approximate. First competitive 100 since 2024 (Dec 18, 2026).</p>
          </Card>
          <ProgressionChart />
        </div>

        <Card>
          <CardHeader title="Upcoming" />
          {upcoming.length === 0 ? (
            <EmptyState compact icon={Waves} title="Nothing upcoming" />
          ) : (
            <ul>{upcoming.map((m) => <MeetRow key={m.id} meet={m} open={openId === m.id} onToggle={() => setOpenId(openId === m.id ? null : m.id)} />)}</ul>
          )}
          <div className="border-t border-line">
            <CardHeader title="Past meets" />
            <ul>{past.map((m) => <MeetRow key={m.id} meet={m} open={openId === m.id} onToggle={() => setOpenId(openId === m.id ? null : m.id)} />)}</ul>
          </div>
        </Card>
      </div>
    </Page>
  )
}
