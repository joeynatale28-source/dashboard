import type { CalendarEvent } from '../types'
import { addDays, dayOf, fmt, toISO } from '../lib/dates'
import { assignments, tests } from './school'
import { pastMeets, upcomingMeets } from './swim'
import { practiceOn } from './schedule'
import { classes } from './classes'
import { TODAY } from './today'

const colorOf = (id: string) => classes.find((c) => c.id === id)?.color ?? '#8C8C8C'
const SWIM = '#0891B2'

/** Calendar events built from the same sample data the other pages use. */
export function eventsBetween(start: string, end: string): CalendarEvent[] {
  const out: CalendarEvent[] = []
  for (let d = start; d <= end; d = addDays(d, 1)) {
    const p = practiceOn(d)
    if (p) out.push({ id: `p-${d}`, label: 'Practice', date: d, time: fmt.clock(p.start), color: SWIM, to: '/swim' })
  }
  tests.forEach((t) => {
    const c = classes.find((x) => x.id === t.classId)!
    out.push({ id: t.id, label: t.short, date: dayOf(t.date), time: fmt.time(t.date), color: c.color, to: '/school' })
  })
  assignments.forEach((a) => {
    const c = classes.find((x) => x.id === a.classId)!
    out.push({ id: a.id, label: `${c.short} due`, date: dayOf(a.due), color: colorOf(a.classId), to: '/school' })
  })
  ;[...upcomingMeets, ...pastMeets].forEach((m) => out.push({ id: m.id, label: 'Swim meet', date: m.date, time: m.warmUp, color: SWIM, to: '/swim' }))
  return out.filter((e) => e.date >= start && e.date <= end)
}

export const DAYLIGHT_URL = 'https://joeynatale28-source.github.io/daylight/'
export const thisMonth = () => toISO(new Date(`${TODAY}T12:00`)).slice(0, 7)
