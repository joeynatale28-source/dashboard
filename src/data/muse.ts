import { classOf } from './classes'
import { BREAK, dayType, nextPractice, nextSchoolDay, onBreak, practiceOn } from './schedule'
import { tests } from './school'
import { upcomingMeet } from './swim'
import { addDays, clock, date as dateOf, daysBetween, dayPart } from '../lib/dates'

/**
 * Muse's welcome. Sample copy for now, but written from the same sample data
 * the page shows and from the real clock, so it never says "tonight" in the
 * morning or names a different day than the page.
 */
export function welcome(now: Date, today: string): string {
  const part = dayPart(now)
  const out: string[] = []
  const dt = dayType(today)
  const back = nextSchoolDay(today)

  if (dt) out.push(`${dt} today, so ${classOf(dt === 'Day 1' ? 'alg' : 'ss').name} is first period.`)
  else if (onBreak(today) || (today < BREAK.start && back > BREAK.end))
    out.push(`${BREAK.name} is here. School starts again ${dateOf(back, today)}, so most of these days are yours.`)
  else out.push(`No school today. Back on ${dateOf(back, today)}.`)

  const test = tests.filter((t) => t.date.slice(0, 10) >= today).sort((a, b) => a.date.localeCompare(b.date))[0]
  if (test) {
    const days = daysBetween(today, test.date)
    const when = days === 0 ? 'today' : days === 1 ? 'tomorrow' : dateOf(test.date, today)
    out.push(`The ${classOf(test.classId).name} test is ${when}; one run of the practice quiz in Study is a good use of twenty minutes.`)
  }

  const meet = upcomingMeet(today)
  const practice = practiceOn(today)
  if (meet && daysBetween(today, meet.date) <= 7) {
    out.push(`${meet.name} is ${daysBetween(today, meet.date) === 1 ? 'tomorrow' : dateOf(meet.date, today)}${meet.warmUp ? `, warm-up at ${meet.warmUp}` : ''}.`)
  } else if (practice && !(part === 'evening' && now.getHours() >= 20)) {
    out.push(`Practice is at ${clock(practice.start)} ${part === 'morning' ? 'this evening' : 'tonight'} at ${practice.venue}.`)
  } else {
    const p = nextPractice(addDays(today, 1))
    out.push(`Next practice is ${dateOf(p.date, today)} at ${clock(p.start)}.`)
  }
  return out.join(' ')
}
