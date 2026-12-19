import type { Assignment, Test } from '../types'

export const assignments: Assignment[] = [
  {
    id: 'a-ovd-1', classId: 'alg', title: 'Chapter 3 test corrections',
    due: '2026-12-09T23:59:00', source: 'Schoology', submission: 'Not submitted', completed: false,
    notes: 'Optional for half credit back. Window probably closed.',
  },
  { id: 'a-1', classId: 'eng', title: 'Vocabulary Unit 7: write 10 sentences', due: '2027-01-04T23:59:00', source: 'Schoology', submission: 'Not submitted', completed: false },
  { id: 'a-2', classId: 'adv', title: 'Lexia: 40 minutes this week', due: '2027-01-08T15:00:00', source: 'Muse', submission: 'Unknown', completed: false, notes: '22 of 40 minutes logged so far.' },
  { id: 'a-3', classId: 'alg', title: 'Point-slope practice, p. 214 #1–25 odd', due: '2027-01-05T23:59:00', source: 'Schoology', submission: 'Not submitted', completed: false },
  { id: 'a-4', classId: 'art', title: 'Value scale: 9-step pencil shading', due: '2027-01-05T13:00:00', source: 'Schoology', submission: 'Submitted', completed: true },
  { id: 'a-5', classId: 'sci', title: 'Balancing equations worksheet (Lab 7 prep)', due: '2027-01-06T08:20:00', source: 'Schoology', submission: 'Submitted', completed: true },
  { id: 'a-6', classId: 'eng', title: 'The Outsiders ch. 5–6 + reading log', due: '2027-01-06T23:59:00', source: 'Schoology', submission: 'Not submitted', completed: false },
  { id: 'a-7', classId: 'ss', title: 'Supply & demand graphing, Ch. 4 guided notes', due: '2027-01-07T08:20:00', source: 'Schoology', submission: 'Not submitted', completed: false },
  { id: 'a-8', classId: 'spa', title: 'Unidad 3 vocab: los días y los meses flashcards', due: '2027-01-07T08:20:00', source: 'Muse', submission: 'Unknown', completed: false, notes: 'Muse made a Knowt set from the Schoology handout.' },
  { id: 'a-9', classId: 'inv', title: 'Bridge design sketch: front, top, side views', due: '2027-01-08T15:10:00', source: 'Schoology', submission: 'Not submitted', completed: false },
  { id: 'a-10', classId: 'pe', title: 'Fitness log, week 1', due: '2027-01-08T23:59:00', source: 'Manual', submission: 'Unknown', completed: false },
  { id: 'a-11', classId: 'sci', title: 'Lab 7 report: conservation of mass', due: '2027-01-11T23:59:00', source: 'Schoology', submission: 'Not submitted', completed: false },
  { id: 'a-12', classId: 'ss', title: 'Field trip permission slip (signed)', due: '2027-01-12T08:20:00', source: 'Manual', submission: 'Unknown', completed: false },
]

export const tests: Test[] = [
  {
    id: 't-1', classId: 'alg', title: 'Unit 4 Test: Linear Equations & Point-Slope',
    date: '2027-01-04T08:20:00', source: 'Schoology',
    topics: ['Point-slope form', 'Parallel & perpendicular lines', 'Slope from two points'], quizId: 'q-alg',
  },
  {
    id: 't-2', classId: 'sci', title: 'Chemical Reactions Quiz',
    date: '2027-01-04T13:40:00', source: 'Schoology',
    topics: ['Balancing equations', 'Reaction types', 'Conservation of mass'], quizId: 'q-chem',
  },
  {
    id: 't-3', classId: 'spa', title: 'Unidad 3 Vocabulary Quiz',
    date: '2027-01-07T12:05:00', source: 'Muse',
    topics: ['Days of the week', 'Months', 'Dates in Spanish'], quizId: 'q-spa',
  },
  {
    id: 't-4', classId: 'ss', title: 'Chapter 4 Test: Markets & Prices',
    date: '2027-01-13T08:20:00', source: 'Schoology',
    topics: ['Supply & demand', 'Equilibrium price', 'Shifts vs. movements'],
  },
]

export const schoolSync = { source: 'Schoology', syncedAt: '2027-01-04T05:02:00' }
