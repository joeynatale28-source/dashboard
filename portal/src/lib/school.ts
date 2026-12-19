import { schoolBreaks, dayAnchor } from '../data/school'
import { addDays, dayKey, parseKey, startOfDay } from './format'

export const breakNameFor = (d: Date) => {
  const k = dayKey(d)
  return schoolBreaks.find(b => k >= b.start && k <= b.end)?.name ?? null
}
export const isWeekend = (d: Date) => d.getDay() === 0 || d.getDay() === 6
export const isSchoolDay = (d: Date) => !isWeekend(d) && !breakNameFor(d)

export function nextSchoolDay(from: Date, inclusive = true): Date {
  let d = startOfDay(from)
  if (!inclusive) d = addDays(d, 1)
  for (let i = 0; i < 400 && !isSchoolDay(d); i++) d = addDays(d, 1)
  return d
}
export function addSchoolDays(from: Date, n: number): Date {
  let d = nextSchoolDay(from, true)
  for (let i = 0; i < n; i++) d = nextSchoolDay(d, false)
  return d
}
/** 1 or 2 for a school day, otherwise null. Counts school days from a known Day 1. */
export function schoolDayNumber(d: Date): 1 | 2 | null {
  if (!isSchoolDay(d)) return null
  const anchor = parseKey(dayAnchor)
  const target = startOfDay(d)
  let n = 0
  if (target >= anchor) for (let x = anchor; x < target; x = addDays(x, 1)) { if (isSchoolDay(x)) n++ }
  else for (let x = target; x < anchor; x = addDays(x, 1)) { if (isSchoolDay(x)) n-- }
  return Math.abs(n) % 2 === 0 ? 1 : 2
}
