import type { BestTime, Meet, SwimResult } from '../types'

export const TEAM = 'SwimRVA Rapids'
export const POOL = 'SwimRVA-CSAC'

/** Sample meets. Warm-up times and event lists are illustrative. */
export const meets: Meet[] = [
  { id: 'm-splash', name: '2027 SRVA 12&U Winter Splash', date: '2027-01-02', venue: POOL, warmUp: '7:30 AM', events: ['50 Free', '50 Back', '50 Fly', '100 Free'] },
  { id: 'm-tacky', name: 'Tacky Sweater Showdown', date: '2026-12-18', venue: POOL, events: ['50 Back', '50 Free', '100 Free'] },
  { id: 'm-turkey', name: 'Turkey Trot Invitational', date: '2026-11-14', venue: POOL, events: ['50 Free', '50 Back', '50 Fly'] },
  { id: 'm-kickoff', name: 'Rapids Fall Kickoff', date: '2026-10-17', venue: POOL, events: ['50 Free', '50 Back', '50 Fly'] },
]

export const results: SwimResult[] = [
  { id: 'r1', meetId: 'm-kickoff', event: '50 Free', date: '2026-10-17', seconds: 36.02 },
  { id: 'r2', meetId: 'm-kickoff', event: '50 Back', date: '2026-10-17', seconds: 42.1 },
  { id: 'r3', meetId: 'm-kickoff', event: '50 Fly', date: '2026-10-17', seconds: 43.45 },
  { id: 'r4', meetId: 'm-turkey', event: '50 Free', date: '2026-11-14', seconds: 35.15 },
  { id: 'r5', meetId: 'm-turkey', event: '50 Back', date: '2026-11-14', seconds: 40.73 },
  { id: 'r6', meetId: 'm-turkey', event: '50 Fly', date: '2026-11-14', seconds: 44.02 },
  { id: 'r7', meetId: 'm-tacky', event: '50 Back', date: '2026-12-18', seconds: 41.66 },
  { id: 'r8', meetId: 'm-tacky', event: '50 Free', date: '2026-12-18', seconds: 35.36 },
  { id: 'r9', meetId: 'm-tacky', event: '100 Free', date: '2026-12-18', seconds: 79, approximate: true },
]

export const bestTimes: BestTime[] = [
  { event: '50 Free', seconds: 35.15 },
  { event: '50 Back', seconds: 40.73 },
  { event: '50 Fly', seconds: 43.45 },
  { event: '100 Free', seconds: 79, approximate: true },
]

export const upcomingMeet = (today: string) => meets.filter((m) => m.date >= today).sort((a, b) => a.date.localeCompare(b.date))[0]
export const pastMeets = (today: string) => meets.filter((m) => m.date < today).sort((a, b) => b.date.localeCompare(a.date))
