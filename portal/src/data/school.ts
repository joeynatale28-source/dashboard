// Sample school calendar + class list. Shaped like the future data model.
export interface SchoolBreak { name: string; start: string; end: string } // inclusive, YYYY-MM-DD

export const schoolBreaks: SchoolBreak[] = [
  { name: 'Thanksgiving Break', start: '2026-11-25', end: '2026-11-29' },
  { name: 'Winter Break', start: '2026-12-19', end: '2027-01-03' },
  { name: 'Martin Luther King Jr. Day', start: '2027-01-18', end: '2027-01-18' },
  { name: 'Presidents Day', start: '2027-02-15', end: '2027-02-15' },
  { name: 'Spring Break', start: '2027-03-29', end: '2027-04-04' },
  { name: 'Memorial Day', start: '2027-05-31', end: '2027-05-31' },
]
// A known Day 1, used to count Day 1 / Day 2 forward and backward.
export const dayAnchor = '2026-12-14'

export interface ClassInfo { name: string; teacher: string; room: string }
export const classes = {
  algebra: { name: 'Algebra I', teacher: 'Abir Abielmona', room: 'Rm 2808' },
  english: { name: 'English 7', teacher: 'Brittany Dawson', room: 'Rm 2709' },
  inventions: { name: 'Inventions & Innovations', teacher: 'Lewis Griffin', room: 'Rm 1503' },
  physical: { name: 'ADV Physical Science', teacher: 'Jack Clark', room: 'Rm 2702' },
  social: { name: 'SS7/Economics ACC', teacher: 'Karen Haluska', room: 'Rm 2703' },
  art: { name: 'Art 7', teacher: 'Steven Cogbill', room: 'Rm 1510' },
  spanish: { name: 'Foundations of Spanish Part A', teacher: 'Chelsea Easter', room: 'Rm 1507' },
  pe: { name: 'Health/PE 7', teacher: 'Carolyn Ludwigson', room: 'GYM' },
  advisory: { name: 'Advisory', teacher: 'Kyle Flanders', room: 'Rm 2706' },
} satisfies Record<string, ClassInfo>

// Day 1 = periods 1–4, Day 2 = periods 5–8.
export const dayClasses: Record<1 | 2, ClassInfo[]> = {
  1: [classes.algebra, classes.english, classes.inventions, classes.physical],
  2: [classes.social, classes.art, classes.spanish, classes.pe],
}
// Sample bell schedule (minutes after midnight). Advisory meets every day.
export const advisorySlot = { start: 8 * 60 + 50, end: 9 * 60 + 5 }
export const periodSlots = [
  { start: 9 * 60 + 10, end: 10 * 60 + 30 },
  { start: 10 * 60 + 35, end: 11 * 60 + 55 },
  { start: 12 * 60 + 30, end: 13 * 60 + 50 },
  { start: 13 * 60 + 55, end: 15 * 60 + 15 },
]
