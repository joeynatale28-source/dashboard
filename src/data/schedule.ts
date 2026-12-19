import type { DayType, Period, Practice } from '../types'
import { addDays, daysBetween, isWeekend, schoolDay, weekday } from '../lib/dates'

/**
 * Day 1 / Day 2 alternates every school day (Mon–Fri) from this anchor.
 * SAMPLE ANCHOR, not confirmed: Monday, Jan 4, 2027 is treated as a Day 1.
 * Holidays aren't modeled yet; the logic pass reads the real rotation.
 */
export const ROTATION_ANCHOR = '2027-01-04'

export function dayType(iso: string): DayType | null {
  if (isWeekend(iso)) return null
  // Count school days between the anchor and the date.
  const span = daysBetween(ROTATION_ANCHOR, iso)
  const step = span >= 0 ? 1 : -1
  let n = 0
  let d = ROTATION_ANCHOR
  for (let i = 0; i !== span; i += step) {
    d = addDays(d, step)
    if (!isWeekend(d)) n++
  }
  return n % 2 === 0 ? 'Day 1' : 'Day 2'
}

/** Bell times are sample values until the real bell schedule is loaded. */
const bells = [
  { start: '08:20', end: '09:50' },
  { start: '09:55', end: '11:25' },
  { start: '12:05', end: '13:35' },
  { start: '13:40', end: '15:10' },
]
const order: Record<DayType, string[]> = {
  'Day 1': ['alg', 'eng', 'inv', 'sci'],
  'Day 2': ['ss', 'art', 'spa', 'pe'],
}

export function periodsFor(day: DayType): Period[] {
  return order[day].map((classId, i) => ({ period: (day === 'Day 1' ? 1 : 5) + i, classId, ...bells[i] }))
}

/** SwimRVA Rapids practice: Mon/Tue/Thu, 6:45–8:00 PM through Feb 18, 2027, otherwise 6:30–7:45 PM. */
export function practiceOn(iso: string): Practice | null {
  if (![1, 2, 4].includes(weekday(iso))) return null
  const late = iso <= '2027-02-18'
  return { date: iso, start: late ? '18:45' : '18:30', end: late ? '20:00' : '19:45', venue: 'SwimRVA-CSAC' }
}

/** The k-th upcoming school day (from `from`, inclusive) on which a class meets. */
export function nextMeeting(classDay: DayType | null, from: string, k = 0): string {
  let d = schoolDay(from, 0)
  let seen = 0
  for (let i = 0; i < 60; i++) {
    if (!classDay || dayType(d) === classDay) {
      if (seen === k) return d
      seen++
    }
    d = schoolDay(d, 1)
  }
  return d
}
