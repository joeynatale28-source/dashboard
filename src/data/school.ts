import type { Assignment, Test } from '../types'
import { at } from '../lib/dates'
import { nextMeeting } from './schedule'
import { TODAY } from './today'

/**
 * Sample homework and tests, dated relative to today so the list never goes
 * stale. Each item lands on a day its class actually meets.
 */
const d1 = (k: number) => nextMeeting('Day 1', TODAY, k)
const d2 = (k: number) => nextMeeting('Day 2', TODAY, k)
const any = (k: number) => nextMeeting(null, TODAY, k)

export const assignments: Assignment[] = [
  { id: 'a1', classId: 'eng', title: 'Vocabulary Unit 7: ten sentences', due: at(d1(0), '23:59'), source: 'Schoology', submission: 'Not submitted', done: false },
  { id: 'a2', classId: 'alg', title: 'Point-slope practice, p. 214 #1–25 odd', due: at(d1(1), '08:20'), source: 'Schoology', submission: 'Not submitted', done: false },
  { id: 'a3', classId: 'art', title: 'Value scale: 9-step pencil shading', due: at(d2(0), '12:05'), source: 'Schoology', submission: 'Submitted', done: true },
  { id: 'a4', classId: 'sci', title: 'Balancing equations worksheet', due: at(d1(1), '13:40'), source: 'Schoology', submission: 'Submitted', done: false },
  { id: 'a5', classId: 'ss', title: 'Supply and demand graphing, Ch. 4 notes', due: at(d2(1), '08:20'), source: 'Schoology', submission: 'Not submitted', done: false },
  { id: 'a6', classId: 'spa', title: 'Unidad 3 flashcards: los días y los meses', due: at(d2(1), '12:05'), source: 'Muse', submission: null, done: false },
  { id: 'a7', classId: 'inv', title: 'Bridge sketch: front, top and side views', due: at(d1(2), '12:05'), source: 'Schoology', submission: 'Not submitted', done: false },
  { id: 'a8', classId: 'adv', title: 'Lexia: 40 minutes this week', due: at(any(4), '15:00'), source: 'Muse', submission: null, done: false },
  { id: 'a9', classId: 'pe', title: 'Fitness log, week 1', due: at(d2(2), '23:59'), source: 'Manual', submission: null, done: false },
]

export const tests: Test[] = [
  { id: 't1', classId: 'alg', title: 'Unit 4 Test: Linear Equations', short: 'Algebra test', date: at(d1(0), '08:20'), quizId: 'q-alg' },
  { id: 't2', classId: 'sci', title: 'Chemical Reactions Quiz', short: 'Science quiz', date: at(d1(1), '13:40'), quizId: 'q-chem' },
  { id: 't3', classId: 'spa', title: 'Unidad 3 Vocabulary Quiz', short: 'Spanish quiz', date: at(d2(1), '12:05'), quizId: 'q-spa' },
]
