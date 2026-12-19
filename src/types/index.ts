/**
 * Shapes of the future data model. Today every value is sample data from
 * src/data; the logic pass will load the same shapes from the backend.
 */

export type ID = string
export type DayType = 'Day 1' | 'Day 2'

export interface ClassInfo {
  id: ID
  name: string
  teacher: string
  room: string // "2808" or "Gym"
  day: DayType | null // null = not in the rotation (Advisory)
  period: number | null
}

export interface Period {
  period: number
  classId: ID
  start: string // "08:20"
  end: string
}

export type Status = 'Not submitted' | 'Submitted' | 'Graded'

export interface Homework {
  id: ID
  classId: ID
  title: string
  due: string // ISO local datetime "2027-01-04T08:20"
  status: Status
  done: boolean
  notes?: string
}

export interface Test {
  id: ID
  classId: ID
  title: string
  date: string // ISO local datetime
  quizId?: ID
}

export interface Practice {
  date: string
  start: string
  end: string
  venue: string
}

export type SwimEvent = '50 Free' | '50 Back' | '50 Fly' | '100 Free'

export interface Meet {
  id: ID
  name: string
  date: string
  venue: string
  warmUp?: string // "7:30 AM"
  events: SwimEvent[]
}

export interface SwimResult {
  id: ID
  meetId: ID
  event: SwimEvent
  date: string
  seconds: number
  approximate?: boolean // shown with ≈
}

export interface BestTime {
  event: SwimEvent
  seconds: number
  approximate?: boolean
}

export interface QuizQuestion {
  prompt: string
  options: string[]
  correct_index: number
  explanation: string
}

export interface Quiz {
  id: ID
  title: string
  classId: ID
  topics: string[]
  questions: QuizQuestion[]
}

export interface QuizAttempt {
  id: ID
  quizId: ID
  date: string
  score: number // percent
}

export interface LinkItem {
  id: ID
  name: string
  url: string | null // null until the address is confirmed
  icon: string
}

export interface Weather {
  temp: number
  summary: string
  advice: string
}
