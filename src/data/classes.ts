import type { ClassInfo } from '../types'

export const classes: ClassInfo[] = [
  { id: 'alg', name: 'Algebra I (College Prep)', shortName: 'Algebra I', teacher: 'Abir Abielmona', room: '2808', color: '#5B9BFF', day: 'Day 1', period: 1 },
  { id: 'eng', name: 'English 7', shortName: 'English 7', teacher: 'Brittany Dawson', room: '2709', color: '#E8A33D', day: 'Day 1', period: 2 },
  { id: 'inv', name: 'Inventions & Innovations', shortName: 'Inventions', teacher: 'Lewis Griffin', room: '1503', color: '#A28BFA', day: 'Day 1', period: 3 },
  { id: 'sci', name: 'ADV Physical Science', shortName: 'Phys Sci', teacher: 'Jack Clark', room: '2702', color: '#3CC6A8', day: 'Day 1', period: 4 },
  { id: 'ss', name: 'SS7/Economics ACC', shortName: 'SS7/Econ', teacher: 'Karen Haluska', room: '2703', color: '#F07171', day: 'Day 2', period: 5 },
  { id: 'art', name: 'Art 7', shortName: 'Art 7', teacher: 'Steven Cogbill', room: '1510', color: '#E9C85A', day: 'Day 2', period: 6 },
  { id: 'spa', name: 'Foundations of Spanish Part A', shortName: 'Spanish', teacher: 'Chelsea Easter', room: '1507', color: '#EC6FB5', day: 'Day 2', period: 7 },
  { id: 'pe', name: 'Health/PE 7', shortName: 'Health/PE', teacher: 'Carolyn Ludwigson', room: 'Gym', color: '#7DD37D', day: 'Day 2', period: 8 },
  { id: 'adv', name: 'Advisory', shortName: 'Advisory', teacher: 'Kyle Flanders', room: '2706', color: '#8A8A8A', day: 'Daily', period: null },
]

export const classById = (id: string): ClassInfo => {
  const c = classes.find((x) => x.id === id)
  if (!c) throw new Error(`Unknown class ${id}`)
  return c
}
