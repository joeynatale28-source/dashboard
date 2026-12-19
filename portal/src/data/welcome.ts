// Muse's daily welcome slot. A real message replaces this later; the sample is built from the
// same data as the rest of the page so it stays true to the real clock.
import { meets } from './swim'
import { breakNameFor, nextSchoolDay, schoolDayNumber } from '../lib/school'
import { diffDays, longDate, minutesLabel, parseKey } from '../lib/format'
import { dueItems } from '../lib/today'

export function sampleWelcome(now: Date): string {
  const parts: string[] = []
  const brk = breakNameFor(now)
  const day = schoolDayNumber(now)
  if (brk) parts.push(`School is out for ${brk}, so the days are yours until classes pick up again on ${longDate(nextSchoolDay(now, false))}.`)
  else if (day) parts.push(`Today is Day ${day}. Your classes are lined up below, and anything due soon sits right under them.`)
  else parts.push(`It's the weekend. Classes start again on ${longDate(nextSchoolDay(now, false))}.`)
  const meet = meets.map(m => ({ ...m, on: parseKey(m.date) })).find(m => diffDays(m.on, now) >= 0)
  if (meet) {
    const n = diffDays(meet.on, now)
    const when = n === 0 ? 'today' : n === 1 ? 'tomorrow' : n < 14 ? `in ${n} days` : `on ${longDate(meet.on)}`
    parts.push(`The ${meet.name} is ${when} at ${meet.pool}, with warm-up at ${minutesLabel(meet.warmupMin)}.`)
  }
  const next = dueItems(now)[0]
  if (next && !brk) parts.push(`Next up on the school side is ${next.title.charAt(0).toLowerCase() + next.title.slice(1)} for ${next.course}.`)
  return parts.join(' ')
}
