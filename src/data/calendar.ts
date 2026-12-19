import type { CalendarEvent } from '../types'
import { assignments, tests } from './school'
import { meets } from './swim'
import { practiceFor } from './schedule'
import { classById } from './classes'

/** Personal sample events. */
const personal: CalendarEvent[] = [
  { id: 'p-1', title: 'Orthodontist', start: '2027-01-13T16:00:00', end: '2027-01-13T16:45:00', category: 'personal', location: 'Short Pump' },
  { id: 'p-2', title: 'MLK Day, no school', start: '2027-01-18', allDay: true, category: 'school' },
  { id: 'p-3', title: 'Grandma’s birthday dinner', start: '2027-01-23T18:00:00', category: 'personal' },
  { id: 'p-4', title: 'Teacher workday, no school', start: '2027-01-25', allDay: true, category: 'school' },
  { id: 'p-5', title: 'Movie night with Leo', start: '2027-01-09T19:00:00', category: 'personal' },
  { id: 'p-6', title: 'Science Museum field trip', start: '2027-01-21T08:30:00', end: '2027-01-21T14:30:00', category: 'school' },
  { id: 'p-7', title: 'Report cards posted', start: '2027-01-29', allDay: true, category: 'school' },
]

function practices(): CalendarEvent[] {
  const out: CalendarEvent[] = []
  for (let day = 1; day <= 31; day++) {
    const iso = `2027-01-${String(day).padStart(2, '0')}`
    const p = practiceFor(iso)
    if (p) out.push({ id: p.id, title: 'Rapids practice', start: `${iso}T${p.start}:00`, end: `${iso}T${p.end}:00`, category: 'swim', location: p.location, href: '/swim' })
  }
  return out
}

export const calendarEvents: CalendarEvent[] = [
  ...assignments
    .filter((a) => a.due >= '2027-01-01')
    .map<CalendarEvent>((a) => ({ id: `cal-${a.id}`, title: `${classById(a.classId).shortName}: ${a.title}`, start: a.due, category: 'school', href: '/school' })),
  ...tests.map<CalendarEvent>((t) => ({ id: `cal-${t.id}`, title: `Test · ${classById(t.classId).name}`, start: t.date, category: 'test', href: '/school' })),
  ...meets
    .filter((m) => m.date >= '2027-01-01')
    .map<CalendarEvent>((m) => ({ id: `cal-${m.id}`, title: m.name, start: m.date, allDay: true, category: 'swim', location: m.venue, href: '/swim' })),
  ...practices(),
  ...personal,
]

export const calendarSync = { source: 'Daylight', syncedAt: '2027-01-04T05:30:00' }
