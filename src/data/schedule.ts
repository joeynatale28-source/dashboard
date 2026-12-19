import type { DayType, Period, Practice } from '../types'
import { addDays, daysBetween, isWeekend, weekday } from '../lib/dates'

/**
 * SAMPLE, not confirmed:
 * - Winter break runs Mon Dec 21, 2026 through Fri Jan 1, 2027.
 * - Mon Jan 4, 2027 is a Day 1; the rotation alternates on school days.
 * - Bell times below.
 * The logic pass replaces all three with the school's real calendar.
 */
export const BREAK = { name: 'Winter break', start: '2026-12-21', end: '2027-01-01' }
export const ROTATION_ANCHOR = '2027-01-04'

export const onBreak = (iso: string) => iso >= BREAK.start && iso <= BREAK.end
export const isSchoolDay = (iso: string) => !isWeekend(iso) && !onBreak(iso)

export function dayType(iso: string): DayType | null {
  if (!isSchoolDay(iso)) return null
  const span = daysBetween(ROTATION_ANCHOR, iso)
  const step = span >= 0 ? 1 : -1
  let n = 0
  let d = ROTATION_ANCHOR
  for (let i = 0; i !== span; i += step) {
    d = addDays(d, step)
    if (isSchoolDay(d)) n++
  }
  return n % 2 === 0 ? 'Day 1' : 'Day 2'
}

/** The first school day on or after `from`. */
export function nextSchoolDay(from: string): string {
  let d = from
  for (let i = 0; i < 60 && !isSchoolDay(d); i++) d = addDays(d, 1)
  return d
}

/** The k-th school day (0-based, from `from` inclusive) on which `day` meets. null = any school day. */
export function nextMeeting(day: DayType | null, from: string, k = 0): string {
  let d = nextSchoolDay(from)
  let seen = 0
  for (let i = 0; i < 120; i++) {
    if (!day || dayType(d) === day) {
      if (seen === k) return d
      seen++
    }
    d = nextSchoolDay(addDays(d, 1))
  }
  return d
}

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
export const periodsFor = (day: DayType): Period[] =>
  order[day].map((classId, i) => ({ period: (day === 'Day 1' ? 1 : 5) + i, classId, ...bells[i] }))

/** SAMPLE: no practice on these holidays. */
const noPractice = ['2026-12-24', '2026-12-31']

/** SwimRVA Rapids: Mon/Tue/Thu, 6:45–8:00 PM (winter schedule) through Feb 18, 2027, then 6:30–7:45 PM. */
export function practiceOn(iso: string): Practice | null {
  if (![1, 2, 4].includes(weekday(iso)) || noPractice.includes(iso)) return null
  const winter = iso <= '2027-02-18'
  return { date: iso, start: winter ? '18:45' : '18:30', end: winter ? '20:00' : '19:45', venue: 'SwimRVA-CSAC' }
}

export function nextPractice(from: string): Practice {
  let d = from
  for (let i = 0; i < 14; i++, d = addDays(d, 1)) {
    const p = practiceOn(d)
    if (p) return p
  }
  return practiceOn(addDays(from, 1))!
}
