import type { BestTime, Meet, SwimResult } from '../types'
import { addDays, weekday } from '../lib/dates'
import { TODAY } from './today'

export const TEAM = 'SwimRVA Rapids'
export const HOME_POOL = 'SwimRVA-CSAC'

/** The Saturday at least `minDays` from today. Upcoming meets stay in the future. */
function saturdayAfter(minDays: number): string {
  let d = addDays(TODAY, minDays)
  while (weekday(d) !== 6) d = addDays(d, 1)
  return d
}

export const upcomingMeets: Meet[] = [
  {
    id: 'm-winter', name: 'Rapids Winter Invitational', date: saturdayAfter(10), venue: HOME_POOL,
    warmUp: '7:30 AM', arrive: 'Arrive by 7:10 AM, team area by bleacher B',
    events: [{ event: '50 Free', number: 14 }, { event: '50 Back', number: 22 }, { event: '100 Free', number: 31 }, { event: '50 Fly', number: 40 }],
  },
  {
    id: 'm-polar', name: 'Polar Bear Sprint Classic', date: saturdayAfter(38), venue: HOME_POOL,
    warmUp: '12:40 PM', arrive: 'Arrive by 12:20 PM',
    events: [{ event: '50 Free', number: 8 }, { event: '50 Back', number: 16 }, { event: '50 Fly', number: 26 }],
  },
]

export const pastMeets: Meet[] = [
  { id: 'm-tacky', name: 'Tacky Sweater Showdown', date: '2026-12-18', venue: HOME_POOL, warmUp: '5:00 PM', arrive: '', events: [] },
  { id: 'm-turkey', name: 'Turkey Trot Invitational', date: '2026-11-14', venue: HOME_POOL, warmUp: '7:00 AM', arrive: '', events: [] },
  { id: 'm-kickoff', name: 'Rapids Fall Kickoff', date: '2026-10-17', venue: HOME_POOL, warmUp: '7:45 AM', arrive: '', events: [] },
  { id: 'm-spring24', name: 'Rapids Spring Classic', date: '2024-03-09', venue: HOME_POOL, warmUp: '7:30 AM', arrive: '', events: [] },
]

export const results: SwimResult[] = [
  { id: 'r1', meetId: 'm-spring24', event: '50 Free', date: '2024-03-09', seconds: 37.41 },
  { id: 'r2', meetId: 'm-spring24', event: '50 Back', date: '2024-03-09', seconds: 43.88 },
  { id: 'r3', meetId: 'm-spring24', event: '100 Free', date: '2024-03-09', seconds: 87.62 },
  { id: 'r4', meetId: 'm-kickoff', event: '50 Free', date: '2026-10-17', seconds: 36.02 },
  { id: 'r5', meetId: 'm-kickoff', event: '50 Back', date: '2026-10-17', seconds: 42.1 },
  { id: 'r6', meetId: 'm-kickoff', event: '50 Fly', date: '2026-10-17', seconds: 43.45 },
  { id: 'r7', meetId: 'm-turkey', event: '50 Free', date: '2026-11-14', seconds: 35.15 },
  { id: 'r8', meetId: 'm-turkey', event: '50 Back', date: '2026-11-14', seconds: 40.73 },
  { id: 'r9', meetId: 'm-turkey', event: '50 Fly', date: '2026-11-14', seconds: 44.02 },
  { id: 'r10', meetId: 'm-tacky', event: '50 Back', date: '2026-12-18', seconds: 41.66 },
  { id: 'r11', meetId: 'm-tacky', event: '50 Free', date: '2026-12-18', seconds: 35.36 },
  { id: 'r12', meetId: 'm-tacky', event: '100 Free', date: '2026-12-18', seconds: 79, approximate: true },
]

export const bestTimes: BestTime[] = [
  { event: '50 Free', seconds: 35.15, date: '2026-11-14', meetId: 'm-turkey', previous: 36.02 },
  { event: '50 Back', seconds: 40.73, date: '2026-11-14', meetId: 'm-turkey', previous: 42.1 },
  { event: '50 Fly', seconds: 43.45, date: '2026-10-17', meetId: 'm-kickoff', previous: null },
  { event: '100 Free', seconds: 79, approximate: true, date: '2026-12-18', meetId: 'm-tacky', previous: 87.62 },
]

export const meetName = (id: string) => [...upcomingMeets, ...pastMeets].find((m) => m.id === id)?.name ?? ''
