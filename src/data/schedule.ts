import type { DayType, ScheduleBlock } from '../types'

/** Bell times are sample values; the logic pass will load the real bell schedule. */
const bells = [
  { start: '08:20', end: '09:50' },
  { start: '09:55', end: '11:25' },
  { start: '12:05', end: '13:35' },
  { start: '13:40', end: '15:10' },
]
const lunch = { start: '11:30', end: '12:00' }

const day1Classes = ['alg', 'eng', 'inv', 'sci']
const day2Classes = ['ss', 'art', 'spa', 'pe']

export function schoolBlocks(day: DayType): ScheduleBlock[] {
  const ids = day === 'Day 1' ? day1Classes : day2Classes
  const blocks: ScheduleBlock[] = ids.map((classId, i) => ({
    id: `${day}-${classId}`,
    label: '',
    start: bells[i].start,
    end: bells[i].end,
    kind: 'class',
    classId,
  }))
  blocks.splice(2, 0, { id: `${day}-lunch`, label: 'Lunch', start: lunch.start, end: lunch.end, kind: 'lunch' })
  return blocks
}

/**
 * Practice: Mon/Tue/Thu evenings with SwimRVA Rapids.
 * 6:45–8:00 PM through Feb 18, 2027, otherwise 6:30–7:45 PM.
 */
export const PRACTICE_DAYS = [1, 2, 4] // Mon, Tue, Thu
export const PRACTICE_LATE_UNTIL = '2027-02-18'

export function practiceFor(dateISO: string): ScheduleBlock | null {
  const d = new Date(dateISO + 'T12:00:00')
  if (!PRACTICE_DAYS.includes(d.getDay())) return null
  const late = dateISO <= PRACTICE_LATE_UNTIL
  return {
    id: `practice-${dateISO}`,
    label: 'Rapids practice',
    start: late ? '18:45' : '18:30',
    end: late ? '20:00' : '19:45',
    kind: 'practice',
    location: 'SwimRVA-CSAC',
  }
}

/** Extra items on today's timeline (sample). */
export const todayExtras: ScheduleBlock[] = [
  { id: 'x-bus', label: 'Bus', start: '07:48', end: '07:48', kind: 'other' },
  { id: 'x-bag', label: 'Pack swim bag', start: '17:45', end: '17:45', kind: 'other' },
]
