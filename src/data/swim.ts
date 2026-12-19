import type { BestTime, Meet, SwimResult } from '../types'

export const TEAM = 'SwimRVA Rapids'
export const HOME_VENUE = 'SwimRVA-CSAC'

export const meets: Meet[] = [
  {
    id: 'm-winter', name: 'Rapids Winter Invitational', date: '2027-01-16', endDate: '2027-01-17',
    venue: HOME_VENUE, session: 'Session 1 · 12 & Under', warmUp: '7:30 AM', arrival: 'Arrive 7:10 AM',
    status: 'upcoming',
    events: [
      { event: '50 Free', eventNumber: 14, heat: 6, lane: 3, seedTime: 35.15 },
      { event: '50 Back', eventNumber: 22, heat: 4, lane: 5, seedTime: 40.73 },
      { event: '100 Free', eventNumber: 31, heat: 3, lane: 2, seedTime: 79, seedApproximate: true },
      { event: '50 Fly', eventNumber: 40, heat: 5, lane: 6, seedTime: 43.45 },
    ],
    notes: ['Team area by bleacher B, bring both team caps.', 'Saturday only for you. Sunday is 13 & Over.', 'Pack a second towel and a snack for the gap after event 22.'],
  },
  {
    id: 'm-polar', name: 'Polar Bear Sprint Classic', date: '2027-02-06',
    venue: 'SwimRVA Aquatics Center', session: 'PM Session · 11–12', warmUp: '12:40 PM', arrival: 'Arrive 12:20 PM',
    status: 'upcoming',
    events: [
      { event: '50 Free', eventNumber: 8, seedTime: 35.15 },
      { event: '50 Back', eventNumber: 16, seedTime: 40.73 },
      { event: '50 Fly', eventNumber: 26, seedTime: 43.45 },
    ],
    notes: ['Heat sheets post Thursday night.', 'Long drive, leave by 11:30 AM.'],
  },
  {
    id: 'm-tacky', name: 'Tacky Sweater Showdown', date: '2026-12-18',
    venue: HOME_VENUE, session: 'Evening Session', warmUp: '5:00 PM', arrival: 'Arrive 4:40 PM',
    status: 'past',
    events: [
      { event: '50 Back', eventNumber: 6, seedTime: 40.73 },
      { event: '50 Free', eventNumber: 12, seedTime: 35.15 },
      { event: '100 Free', eventNumber: 20, seedTime: null },
    ],
    notes: ['First competitive 100 Free since 2024.'],
  },
  {
    id: 'm-turkey', name: 'Turkey Trot Invitational', date: '2026-11-14',
    venue: 'SwimRVA Aquatics Center', session: 'AM Session · 12 & Under', warmUp: '7:00 AM', arrival: 'Arrive 6:40 AM',
    status: 'past',
    events: [
      { event: '50 Free', eventNumber: 10, seedTime: 36.02 },
      { event: '50 Back', eventNumber: 18, seedTime: 42.1 },
      { event: '50 Fly', eventNumber: 30, seedTime: 43.45 },
    ],
    notes: [],
  },
  {
    id: 'm-kickoff', name: 'Rapids Fall Kickoff', date: '2026-10-17',
    venue: HOME_VENUE, session: 'AM Session', warmUp: '7:45 AM', arrival: 'Arrive 7:25 AM',
    status: 'past',
    events: [
      { event: '50 Free', eventNumber: 4, seedTime: 37.41 },
      { event: '50 Back', eventNumber: 9, seedTime: 43.88 },
      { event: '50 Fly', eventNumber: 15, seedTime: 46.9 },
    ],
    notes: [],
  },
  {
    id: 'm-spring24', name: 'Rapids Spring Classic 2024', date: '2024-03-09',
    venue: HOME_VENUE, session: 'AM Session · 10 & Under', warmUp: '7:30 AM', arrival: 'Arrive 7:10 AM',
    status: 'past',
    events: [
      { event: '50 Free', eventNumber: 7, seedTime: null },
      { event: '50 Back', eventNumber: 13, seedTime: null },
      { event: '100 Free', eventNumber: 21, seedTime: null },
    ],
    notes: [],
  },
]

export const results: SwimResult[] = [
  // Spring 2024
  { id: 'r-1', meetId: 'm-spring24', event: '50 Free', date: '2024-03-09', time: 37.41, place: 9 },
  { id: 'r-2', meetId: 'm-spring24', event: '50 Back', date: '2024-03-09', time: 43.88, place: 7 },
  { id: 'r-3', meetId: 'm-spring24', event: '100 Free', date: '2024-03-09', time: 87.62, place: 11 },
  // Fall Kickoff
  { id: 'r-4', meetId: 'm-kickoff', event: '50 Free', date: '2026-10-17', time: 36.02, place: 6 },
  { id: 'r-5', meetId: 'm-kickoff', event: '50 Back', date: '2026-10-17', time: 42.1, place: 5 },
  { id: 'r-6', meetId: 'm-kickoff', event: '50 Fly', date: '2026-10-17', time: 43.45, place: 4 },
  // Turkey Trot
  { id: 'r-7', meetId: 'm-turkey', event: '50 Free', date: '2026-11-14', time: 35.15, place: 4 },
  { id: 'r-8', meetId: 'm-turkey', event: '50 Back', date: '2026-11-14', time: 40.73, place: 3 },
  { id: 'r-9', meetId: 'm-turkey', event: '50 Fly', date: '2026-11-14', time: 44.02, place: 6 },
  // Tacky Sweater Showdown (Dec 18, 2026)
  { id: 'r-10', meetId: 'm-tacky', event: '50 Back', date: '2026-12-18', time: 41.66, place: 4 },
  { id: 'r-11', meetId: 'm-tacky', event: '50 Free', date: '2026-12-18', time: 35.36, place: 5 },
  { id: 'r-12', meetId: 'm-tacky', event: '100 Free', date: '2026-12-18', time: 79, approximate: true, place: 7 },
]

/** Kickoff 50 Fly had no earlier swim, so its pre-season mark is from practice time trials. */
export const bestTimes: BestTime[] = [
  { event: '50 Free', time: 35.15, date: '2026-11-14', meetId: 'm-turkey', previous: 36.02 },
  { event: '50 Back', time: 40.73, date: '2026-11-14', meetId: 'm-turkey', previous: 42.1 },
  { event: '50 Fly', time: 43.45, date: '2026-10-17', meetId: 'm-kickoff', previous: 46.9 },
  { event: '100 Free', time: 79, approximate: true, date: '2026-12-18', meetId: 'm-tacky', previous: 87.62 },
]

export const swimSync = { source: 'SwimRVA', syncedAt: '2026-12-19T09:14:00' }
