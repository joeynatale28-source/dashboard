import type { Assignment } from '../types'
// Due dates resolve against the real clock (school days only), so nothing rots
// and nothing lands on a holiday.
export const assignments: Assignment[] = [
  { id: 'english-ch9-10', course: 'English 7', title: 'Read chapters 9 and 10', kind: 'homework', status: 'In progress', due: { schoolDays: 0 } },
  { id: 'algebra-quiz', course: 'Algebra I', title: 'Quiz: solving linear equations', kind: 'quiz', status: 'Not started', due: { schoolDays: 1 } },
  { id: 'physical-density', course: 'ADV Physical Science', title: 'Density lab write-up', kind: 'homework', status: 'In progress', due: { schoolDays: 2 } },
  { id: 'econ-test', course: 'SS7/Economics ACC', title: 'Unit test: supply and demand', kind: 'test', status: 'Not started', due: { onDay: 2 } },
  { id: 'spanish-vocab', course: 'Foundations of Spanish Part A', title: 'Vocabulary, unit 4', kind: 'homework', status: 'Not started', due: { schoolDays: 3 } },
  { id: 'art-value', course: 'Art 7', title: 'Finish the value study', kind: 'homework', status: 'Not started', due: { schoolDays: 4 } },
]
export const quizzes = [{ id: 'spanish-unit-3', subject: 'Spanish vocabulary, unit 3', score: '18 of 20' }]
