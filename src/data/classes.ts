import type { ClassInfo } from '../types'

/** Hungary Creek Middle School, 7th grade. Day 1 = periods 1–4, Day 2 = periods 5–8. */
export const classes: ClassInfo[] = [
  { id: 'alg', name: 'Algebra I', teacher: 'Abir Abielmona', room: '2808', day: 'Day 1', period: 1 },
  { id: 'eng', name: 'English 7', teacher: 'Brittany Dawson', room: '2709', day: 'Day 1', period: 2 },
  { id: 'inv', name: 'Inventions & Innovations', teacher: 'Lewis Griffin', room: '1503', day: 'Day 1', period: 3 },
  { id: 'sci', name: 'ADV Physical Science', teacher: 'Jack Clark', room: '2702', day: 'Day 1', period: 4 },
  { id: 'ss', name: 'SS7/Economics ACC', teacher: 'Karen Haluska', room: '2703', day: 'Day 2', period: 5 },
  { id: 'art', name: 'Art 7', teacher: 'Steven Cogbill', room: '1510', day: 'Day 2', period: 6 },
  { id: 'spa', name: 'Foundations of Spanish Part A', teacher: 'Chelsea Easter', room: '1507', day: 'Day 2', period: 7 },
  { id: 'pe', name: 'Health/PE 7', teacher: 'Carolyn Ludwigson', room: 'Gym', day: 'Day 2', period: 8 },
  { id: 'adv', name: 'Advisory', teacher: 'Kyle Flanders', room: '2706', day: null, period: null },
]

export const classOf = (id: string) => classes.find((c) => c.id === id) ?? classes[classes.length - 1]
export const room = (r: string) => (/^\d/.test(r) ? `Room ${r}` : r)
