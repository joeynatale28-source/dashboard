import { advisorySlot, classes, dayClasses, periodSlots } from '../data/school'
import { assignments } from '../data/homework'
import { bestTimes, meets, practice, swimTeam } from '../data/swim'
import { calendarFor } from './calendar'
import { addSchoolDays, breakNameFor, isSchoolDay, nextSchoolDay, schoolDayNumber } from './school'
import { addDays, diffDays, dueLabel, longDate, minutesLabel, nowMinutes, parseKey, startOfDay } from './format'

export interface TodayRow { id: string; title: string; sub: string; right: string; strong?: boolean }

const roomPart = (room: string) => room

export function todayRows(now: Date): { rows: TodayRow[]; emptyTitle: string; emptySub: string } {
  const rows: (TodayRow & { start: number })[] = []
  const mins = nowMinutes(now)
  const day = schoolDayNumber(now)
  if (day) {
    const add = (id: string, title: string, sub: string, start: number, end: number) => {
      if (end <= mins) return
      const live = start <= mins
      rows.push({ id, title, sub, start, right: live ? 'Now' : minutesLabel(start), strong: live })
    }
    add('advisory', classes.advisory.name, `${classes.advisory.teacher} · ${roomPart(classes.advisory.room)}`, advisorySlot.start, advisorySlot.end)
    dayClasses[day].forEach((c, i) => {
      const period = (day === 1 ? 0 : 4) + i + 1
      add(`p${period}`, c.name, `Period ${period} · ${c.teacher} · ${roomPart(c.room)}`, periodSlots[i].start, periodSlots[i].end)
    })
  }
  if (practice.days.includes(now.getDay()) && practice.endMin > mins) {
    const live = practice.startMin <= mins
    rows.push({ id: 'practice', title: 'Swim practice', sub: `${swimTeam.name} · ${swimTeam.pool} · until ${minutesLabel(practice.endMin)}`, start: practice.startMin, right: live ? 'Now' : minutesLabel(practice.startMin), strong: live })
  }
  rows.sort((a, b) => a.start - b.start)
  const brk = breakNameFor(now)
  const resume = nextSchoolDay(now, false)
  const emptySub = brk || !isSchoolDay(now) ? `School resumes ${longDate(resume)}` : 'Nothing else on the schedule'
  return { rows, emptyTitle: isSchoolDay(now) ? 'Done for the day' : 'No classes today', emptySub }
}

export interface DueItem { id: string; title: string; sub: string; right: string; date: Date; kind: string; course: string }
export function dueItems(now: Date): DueItem[] {
  const today = startOfDay(now)
  const first = nextSchoolDay(today, true)
  return assignments
    .map((a, order) => {
      let date: Date
      if ('schoolDays' in a.due) date = addSchoolDays(today, a.due.schoolDays)
      else { date = first; for (let i = 0; i < 20 && schoolDayNumber(date) !== a.due.onDay; i++) date = nextSchoolDay(date, false) }
      return { id: a.id, title: a.title, sub: `${a.course} · ${a.status}`, right: dueLabel(date, now), date, kind: a.kind, course: a.course, order }
    })
    .sort((a, b) => a.date.getTime() - b.date.getTime() || a.order - b.order)
}
export const testToday = (now: Date) => dueItems(now).find(i => i.kind === 'test' && diffDays(i.date, now) === 0) ?? null

export function nextMeet(now: Date) {
  return meets.map(m => ({ ...m, on: parseKey(m.date) })).filter(m => diffDays(m.on, now) >= 0).sort((a, b) => a.on.getTime() - b.on.getTime())[0] ?? null
}
export { bestTimes }
export function nextPracticeLabel(now: Date): string {
  for (let i = 0; i < 8; i++) {
    const d = addDays(now, i)
    if (practice.days.includes(d.getDay()) && (i > 0 || practice.endMin > nowMinutes(now))) return `${i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d.getDay()]} ${minutesLabel(practice.startMin)}`
  }
  return ''
}
export { calendarFor }
