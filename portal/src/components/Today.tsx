import { useState } from 'react'
import { bestTimes, dueItems, nextMeet, testToday, todayRows } from '../lib/today'
import { longDate, minutesLabel } from '../lib/format'
import { swimTeam } from '../data/swim'
import type { PortalConfig } from '../types'

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="m-0 mb-1 text-[15px] font-semibold">{title}</h2>
      <div className="[&>*+*]:border-t [&>*+*]:border-hair border-t border-hair">{children}</div>
    </div>
  )
}
function Row({ title, sub, right, strong }: { title: string; sub?: string; right?: string; strong?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-6 py-3.5">
      <div className="min-w-0">
        <div className="text-[15px] font-medium leading-snug">{title}</div>
        {sub && <div className="mt-0.5 text-[13px] leading-snug text-ink-2">{sub}</div>}
      </div>
      {right && <div className={`tnum shrink-0 pt-px text-[14px] ${strong ? 'font-semibold text-ink' : 'text-ink-2'}`}>{right}</div>}
    </div>
  )
}
function More({ n, open, toggle }: { n: number; open: boolean; toggle: () => void }) {
  if (n <= 0 && !open) return null
  return <div className="border-t border-hair py-3"><button className="text-btn tx" onClick={toggle}>{open ? 'Show less' : `${n} more`}</button></div>
}

export function Today({ now, cfg }: { now: Date; cfg: PortalConfig['today'] }) {
  const [openGroup, setOpenGroup] = useState<string | null>(null)
  const cap = cfg.rows
  const t = todayRows(now)
  const due = dueItems(now)
  const test = testToday(now)
  const dueRows = due.filter(d => d.id !== test?.id)
  const meet = nextMeet(now)
  const show = (key: string, n: number) => (openGroup === key ? n : cap)
  const toggle = (k: string) => setOpenGroup(g => (g === k ? null : k))

  return (
    <section aria-label="Today at a glance" className="mt-14 flex flex-col gap-9">
      {cfg.showToday && (
        <Group title="Today">
          {t.rows.length === 0 && <Row title={t.emptyTitle} sub={t.emptySub} />}
          {t.rows.slice(0, show('today', t.rows.length)).map(r => <Row key={r.id} {...r} />)}
          <More n={t.rows.length - cap} open={openGroup === 'today'} toggle={() => toggle('today')} />
        </Group>
      )}
      {cfg.showDue && dueRows.length + (test ? 1 : 0) > 0 && (
        <Group title="Due soon">
          {test && <div className="py-3.5 text-[15px] font-semibold">Test today · {test.course}</div>}
          {dueRows.slice(0, show('due', dueRows.length)).map(d => <Row key={d.id} title={d.title} sub={d.sub} right={d.right} />)}
          <More n={dueRows.length - cap} open={openGroup === 'due'} toggle={() => toggle('due')} />
        </Group>
      )}
      {cfg.showSwim && (
        <Group title="Swim">
          {meet && (
            <Row title={meet.name} sub={`${longDate(meet.on)} · ${meet.pool}`} right={minutesLabel(meet.warmupMin)} strong />
          )}
          <div className="py-3.5">
            <div className="mb-1.5 text-[13px] text-ink-2">Best times · {swimTeam.name}</div>
            {bestTimes.map(b => (
              <div key={b.event} className="flex items-baseline justify-between py-1 text-[15px]">
                <span>{b.event}</span><span className="tnum text-ink-2">{b.time}</span>
              </div>
            ))}
          </div>
        </Group>
      )}
    </section>
  )
}
