import type { Homework, Test } from '../types'
import { at } from '../lib/dates'
import { nextMeeting } from './schedule'
import { TODAY } from './today'

/**
 * Sample homework and tests in Joey's real classes. Dates are placed on the
 * next days each class actually meets, so the list never goes stale.
 */
const d1 = (k: number) => nextMeeting('Day 1', TODAY, k)
const d2 = (k: number) => nextMeeting('Day 2', TODAY, k)

export const homework: Homework[] = [
  { id: 'h1', classId: 'eng', title: 'Vocabulary Unit 7: ten sentences', due: at(d1(0), '08:20'), status: 'Not submitted', done: false, notes: 'Use each word once. Underline the vocabulary word.' },
  { id: 'h2', classId: 'alg', title: 'Point-slope practice, p. 214 #1–25 odd', due: at(d1(0), '08:20'), status: 'Not submitted', done: false, notes: 'Show the slope calculation for each problem.' },
  { id: 'h3', classId: 'art', title: 'Value scale: 9-step pencil shading', due: at(d2(0), '12:05'), status: 'Submitted', done: true },
  { id: 'h4', classId: 'ss', title: 'Supply and demand graphing, Ch. 4 notes', due: at(d2(0), '08:20'), status: 'Not submitted', done: false },
  { id: 'h5', classId: 'sci', title: 'Balancing equations worksheet', due: at(d1(1), '13:40'), status: 'Not submitted', done: false, notes: 'Front and back. Coefficients only, no subscripts changed.' },
  { id: 'h6', classId: 'spa', title: 'Unidad 3 flashcards: los días y los meses', due: at(d2(1), '12:05'), status: 'Not submitted', done: false },
  { id: 'h7', classId: 'inv', title: 'Bridge sketch: front, top and side views', due: at(d1(2), '12:05'), status: 'Not submitted', done: false },
  { id: 'h8', classId: 'pe', title: 'Fitness log, week 1', due: at(d2(2), '13:40'), status: 'Not submitted', done: false },
]

export const tests: Test[] = [
  { id: 't1', classId: 'alg', title: 'Unit 4 Test: Linear Equations', date: at(d1(0), '08:20'), quizId: 'q-alg' },
  { id: 't2', classId: 'sci', title: 'Chemical Reactions Quiz', date: at(d1(2), '13:40'), quizId: 'q-chem' },
  { id: 't3', classId: 'spa', title: 'Unidad 3 Vocabulary Quiz', date: at(d2(2), '12:05'), quizId: 'q-spa' },
]
