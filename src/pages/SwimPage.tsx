import { useState } from 'react'
import { MapPin, Waves } from 'lucide-react'
import { TODAY } from '../data/today'
import { bestTimes, meetName, pastMeets, results, TEAM, upcomingMeets } from '../data/swim'
import { daysBetween, fmt } from '../lib/dates'
import { drop, swimTime } from '../lib/swim'
import { Page, PageHead, Section, Seg, useWidth } from '../components/ui/ui'
import type { SwimEvent } from '../types'

const EVENTS: SwimEvent[] = ['50 Free', '50 Back', '50 Fly', '100 Free']

/** Hand-drawn SVG line. Lower times plot higher: faster is up. */
function Progression() {
  const [event, setEvent] = useState<SwimEvent>('50 Free')
  const pts = results.filter((r) => r.event === event).sort((a, b) => a.date.localeCompare(b.date))
  const [box, width] = useWidth<HTMLDivElement>()
  const W = Math.max(width, 280)
  const H = 220
  const L = 56
  const R = 20
  const T = 16
  const B = 36
  const ys = pts.map((p) => p.seconds)
  const lo = Math.min(...ys)
  const hi = Math.max(...ys)
  const pad = Math.max((hi - lo) * 0.15, 0.5)
  const y = (s: number) => T + ((s - (lo - pad)) / (hi + pad - (lo - pad))) * (H - T - B) // smaller seconds → smaller y → higher
  const x = (i: number) => (pts.length === 1 ? (L + W - R) / 2 : L + (i / (pts.length - 1)) * (W - L - R))
  const ticks = [lo, (lo + hi) / 2, hi]
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p.seconds).toFixed(1)}`).join(' ')

  return (
    <Section
      title="Progression"
      aside={<Seg label="Event" value={event} onChange={setEvent} options={EVENTS.map((e) => ({ value: e, label: e }))} />}
    >
      <div className="px-3" ref={box}>
        <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="block max-w-full" role="img" aria-label={`${event} times by meet. Faster is higher.`}>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke="var(--line)" />
              <text x={L - 10} y={y(t) + 4} textAnchor="end" fontSize="12" fill="var(--ink3)" className="num">
                {swimTime(t)}
              </text>
            </g>
          ))}
          <text x={14} y={T + 4} fontSize="12" fill="var(--ink3)">Faster ↑</text>
          {pts.length > 1 && <path d={d} fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />}
          {pts.map((p, i) => (
            <g key={p.id}>
              <circle cx={x(i)} cy={y(p.seconds)} r="4.5" fill="var(--ink)" stroke="var(--bg)" strokeWidth="2">
                <title>{`${meetName(p.meetId)}: ${swimTime(p.seconds, p.approximate)}`}</title>
              </circle>
              <text x={x(i)} y={H - 12} textAnchor="middle" fontSize="12" fill="var(--ink3)">
                {fmt.md(p.date)}
                {p.date < '2025' ? ' ’24' : ''}
              </text>
            </g>
          ))}
        </svg>
        {pts.length < 2 && <p className="t-meta">One swim so far. A line appears after the next one.</p>}
      </div>
    </Section>
  )
}

export default function SwimPage() {
  const m = upcomingMeets[0]
  return (
    <Page>
      <PageHead title="Swim" sub={TEAM} />

      {m && (
        <Section title="Next meet" first>
          <div className="px-3">
            <p className="text-[17px] font-semibold tracking-[-0.01em]">{m.name}</p>
            <p className="t-sub flex flex-wrap items-center gap-x-1.5">
              {fmt.long(m.date)} · in {daysBetween(TODAY, m.date)} days · <MapPin size={14} strokeWidth={1.75} /> {m.venue}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-12 gap-y-4">
              <div>
                <p className="t-label">Warm-up</p>
                <p className="num text-[34px] leading-tight font-semibold tracking-[-0.03em]">{m.warmUp}</p>
                <p className="t-meta">{m.arrive}</p>
              </div>
              <div>
                <p className="t-label mb-1">Your events</p>
                {m.events.map((e) => (
                  <p key={e.event} className="num text-[15px]">
                    <span className="inline-block w-9 text-ink3">#{e.number}</span> {e.event}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </Section>
      )}

      <Section title="Best times">
        <div className="overflow-x-auto px-3">
          <table className="w-full text-[14.5px]">
            <thead>
              <tr className="t-label text-left">
                <th className="pb-2 font-medium">Event</th>
                <th className="pb-2 text-right font-medium">Best</th>
                <th className="pb-2 pl-4 font-medium sm:pl-6">Date</th>
                <th className="hidden pb-2 font-medium sm:table-cell">Meet</th>
                <th className="pb-2 text-right font-medium">Drop</th>
              </tr>
            </thead>
            <tbody>
              {bestTimes.map((b) => {
                const dr = drop(b.seconds, b.previous, b.approximate)
                return (
                  <tr key={b.event} className="border-t border-line">
                    <td className="py-3 whitespace-nowrap">{b.event}</td>
                    <td className="num py-3 text-right font-semibold">{swimTime(b.seconds, b.approximate)}</td>
                    <td className="num py-3 pl-4 whitespace-nowrap text-ink2 sm:pl-6">{fmt.mdy(b.date)}</td>
                    <td className="hidden py-3 text-ink2 sm:table-cell">{meetName(b.meetId)}</td>
                    <td className={dr ? 'num py-3 text-right whitespace-nowrap text-ok' : 'py-3 text-right whitespace-nowrap text-ink3'}>{dr ?? 'First swim'}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          <p className="t-meta mt-2">100 Free ≈1:19 is approximate: first competitive 100 since 2024, Dec 18, 2026.</p>
        </div>
      </Section>

      <Section title="Past meets">
        <div className="space-y-2">
          {pastMeets.map((pm) => {
            const rs = results.filter((r) => r.meetId === pm.id)
            return (
              <div key={pm.id} className="row">
                <span className="lead text-ink3"><Waves size={16} strokeWidth={1.75} /></span>
                <span className="title">{pm.name}</span>
                <span className="side">{fmt.mdy(pm.date)}</span>
                <span className="subtitle">{rs.map((r) => `${r.event} ${swimTime(r.seconds, r.approximate)}`).join(' · ')}</span>
              </div>
            )
          })}
        </div>
      </Section>

      <Progression />
    </Page>
  )
}
