/**
 * Data model. Shaped like the future backend so the logic pass can replace
 * src/data/* with real queries without touching components.
 * Dates are local ISO strings: "YYYY-MM-DD" or "YYYY-MM-DDTHH:mm".
 */

export type ID = string
export type DayType = 'Day 1' | 'Day 2'

/* ---------------------------------- School --------------------------------- */

export interface ClassInfo {
  id: ID
  name: string // full name, always shown in full
  short: string // short label for calendar chips
  teacher: string
  room: string
  color: string // dot / chip only
  day: DayType | null // null = Advisory
  period: number | null
}

export interface Period {
  period: number
  classId: ID
  start: string // "08:20"
  end: string
}

export type ItemSource = 'Schoology' | 'Muse' | 'Manual'
export type Submission = 'Submitted' | 'Not submitted' | null

export interface Assignment {
  id: ID
  classId: ID
  title: string
  due: string // ISO datetime
  source: ItemSource
  submission: Submission
  done: boolean
}

export interface Test {
  id: ID
  classId: ID
  title: string
  short: string // e.g. "Algebra test"
  date: string // ISO datetime
  quizId?: ID
}

export interface Practice {
  date: string
  start: string
  end: string
  venue: string
}

/* ----------------------------------- Swim ---------------------------------- */

export type SwimEvent = '50 Free' | '50 Back' | '50 Fly' | '100 Free'

export interface MeetEvent {
  event: SwimEvent
  number: number
}

export interface Meet {
  id: ID
  name: string
  date: string
  venue: string
  warmUp: string // "7:30 AM"
  arrive: string
  events: MeetEvent[]
}

export interface SwimResult {
  id: ID
  meetId: ID
  event: SwimEvent
  date: string
  seconds: number
  approximate?: boolean
}

export interface BestTime {
  event: SwimEvent
  seconds: number
  approximate?: boolean
  date: string
  meetId: ID
  previous: number | null
}

/* ----------------------------------- Study --------------------------------- */

export interface QuizStrictness {
  warn_at_events: number
  auto_submit_at_events: number
  one_at_a_time: boolean
  allow_back: boolean
}

export interface QuizQuestion {
  prompt: string
  options: string[] // 4
  /** Review layout only. No grading logic reads it. */
  correct_index: number
  explanation: string
}

export interface Quiz {
  id: ID
  title: string
  subject: string // full class name
  classId: ID
  topics: string[]
  strictness: QuizStrictness
  questions: QuizQuestion[]
  status: 'ready' | 'pending'
}

export interface QuizAttempt {
  id: ID
  quizId: ID
  date: string
  score: number // percent
  integrity: string // sample summary, e.g. "2 tab switches · 48s away"
  /** Sample stored answers for the review layout. null = skipped. */
  answers: (number | null)[]
}

/* ----------------------------------- Links --------------------------------- */

export type LinkCategory = 'School' | 'Swim' | 'Apps' | 'Dev'

export interface Link {
  id: ID
  name: string
  url: string | null // null = not set yet
  category: LinkCategory
  icon: string // key in BrandIcon registry
  scale: number // optical size nudge, 0.8–1.2
  favorite: boolean
  comingSoon?: boolean
}

/* ----------------------------------- Muse ---------------------------------- */

export interface WelcomeMessage {
  date: string
  body: string
}

export interface SyncStatus {
  label: string
  state: 'ok' | 'failed'
  at: string
  detail: string
}

export interface AuditEntry {
  id: ID
  actor: 'Muse' | 'Joey' | 'System'
  action: string
  target: string
  at: string
}

/* ----------------------------------- Site ---------------------------------- */

export type HomeBlock = 'today' | 'due' | 'meet' | 'favorites'

export interface CalendarEvent {
  id: ID
  label: string // short, fits a chip
  date: string
  time?: string // "6:45 PM"
  color: string
  to?: string
}

export interface Weather {
  temp: number
  summary: string
  hint: string
}

export interface Passkey {
  id: ID
  name: string
  added: string
}

export interface DeviceSession {
  id: ID
  device: string
  lastActive: string
  current: boolean
}
