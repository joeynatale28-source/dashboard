import { useLayoutEffect, useRef, useState } from 'react'
import { TODAY } from '../data/today'
import { bestTimes, pastMeets, POOL, results, TEAM, upcomingMeet } from '../data/swim'
import { date } from '../lib/dates'
import { swimTime } from '../lib/swim'
import { Page, Section } from '../components/ui'

/** One quiet line chart: 50 Free by meet. Lower time plots higher, so faster is up. */
function Progression() {
  const box = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(600)
  useLayoutEffect(() => {
    if (!box.current) return
    const ro = new ResizeObserver(([e]) => setW(Math.max(280, Math.round(e.contentRect.width))))
    ro.observe(box.current)
    return () => ro.disconnect()
  }, [])
  const pts = results.filter((r) => r.event === '50 Free').sort((a, b) => a.date.localeCompare(b.date))
  const H = 220
  const L = 56, R = 24, T = 28, B = 40
  const ys = pts.map((p) => p.seconds)
  const lo = Math.min(...ys), hi = Math.max(...ys)
  const pad = Math.max((hi - lo) * 0.2, 0.3)
  const y = (s: number) => T + ((s - (lo - pad)) / (hi + pad - (lo - pad))) * (H - T - B)
  const x = (i: number) => L + (pts.length === 1 ? 0.5 : i / (pts.length - 1)) * (w - L - R)
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p.seconds).toFixed(1)}`).join(' ')
  return (
    <div ref={box} style={{ paddingTop: 16 }}>
      <svg width={w} height={H} role="img" aria-label="50 Free times by meet. Faster is higher." style={{ display: 'block' }}>
        <text x={0} y={14} fontSize="12" fill="var(--ink3)">Seconds (faster ↑)</text>
        {[lo, hi].map((t) => (
          <g key={t}>
            <line x1={L} x2={w - R} y1={y(t)} y2={y(t)} stroke="var(--line)" />
            <text x={L - 12} y={y(t) + 4} textAnchor="end" fontSize="12" fill="var(--ink3)" className="num">{swimTime(t)}</text>
          </g>
        ))}
        <path d={d} fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        {pts.map((p, i) => (
          <g key={p.id}>
            <circle cx={x(i)} cy={y(p.seconds)} r="4" fill="var(--ink)" stroke="var(--bg)" strokeWidth="2" />
            <text x={x(i)} y={H - 12} textAnchor={i === 0 ? 'start' : i === pts.length - 1 ? 'end' : 'middle'} fontSize="12" fill="var(--ink3)">
              {date(p.date, TODAY).replace(/^\w+, /, '')}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}

export default function SwimPage() {
  const meet = upcomingMeet(TODAY)
  const past = pastMeets(TODAY)
  return (
    <Page>
      <h1 className="h1">Swim</h1>
      <p className="lede">{TEAM} · {POOL}</p>

      {meet && (
        <Section label="Next meet">
          <div className="lines">
            <p style={{ fontSize: 17, fontWeight: 600, letterSpacing: '-0.01em' }}>{meet.name}</p>
            <p className="sub">{date(meet.date, TODAY)} · {meet.venue}{meet.warmUp ? ` · warm-up ${meet.warmUp}` : ''}</p>
            <p className="sub">Your events: {meet.events.join(', ')}</p>
          </div>
        </Section>
      )}

      <Section label="Best times">
        {bestTimes.map((b) => (
          <div key={b.event} className="row compact">
            <span className="row-main row-title">{b.event}</span>
            <span className="row-side strong">{swimTime(b.seconds, b.approximate)}</span>
          </div>
        ))}
      </Section>

      <Section label="Past meets">
        {past.map((m) => {
          const rs = results.filter((r) => r.meetId === m.id)
          return (
            <div key={m.id} className="row">
              <div className="row-main">
                <p className="row-title">{m.name}</p>
                <p className="row-sub">{rs.map((r) => `${r.event} ${swimTime(r.seconds, r.approximate)}`).join(' · ')}</p>
              </div>
              <span className="row-side">{date(m.date, TODAY)}</span>
            </div>
          )
        })}
      </Section>

      <Section label="50 Free over time">
        <Progression />
      </Section>
    </Page>
  )
}
