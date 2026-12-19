/**
 * Data model types.
 *
 * These are shaped like the future backend data model so the logic pass can
 * swap the sample files in src/data for real queries without touching the UI.
 * Dates are ISO strings (YYYY-MM-DD or full ISO datetimes, local time).
 */

export type ID = string

/* ---------------------------------- Links --------------------------------- */

export type LinkCategory = 'School' | 'Swim' | 'Apps' | 'Dev'

export interface Link {
  id: ID
  title: string
  url: string | null // null = placeholder tile (e.g. Drive, TBD)
  description?: string
  category: LinkCategory
  /** Key into the icon registry (src/components/ui/BrandIcon.tsx). */
  icon: string
  /** Per-icon optical size nudge, 0.7–1.3. */
  iconScale: number
  favorite: boolean
  status?: 'active' | 'coming-soon'
}

export interface LinkGroup {
  category: LinkCategory
  description: string
  linkIds: ID[]
}

/* --------------------------------- School --------------------------------- */

export type DayType = 'Day 1' | 'Day 2'

export interface ClassInfo {
  id: ID
  name: string // full name, always displayed in full
  shortName: string
  teacher: string
  room: string
  color: string
  day: DayType | 'Daily'
  period: number | null
}

export type ItemSource = 'Schoology' | 'Muse' | 'Manual'
export type SubmissionStatus = 'Submitted' | 'Not submitted' | 'Unknown'

export interface Assignment {
  id: ID
  classId: ID
  title: string
  due: string // ISO datetime
  source: ItemSource
  submission: SubmissionStatus
  completed: boolean
  notes?: string
}

export interface Test {
  id: ID
  classId: ID
  title: string
  date: string // ISO datetime
  source: ItemSource
  topics: string[]
  quizId?: ID // practice quiz in Study, when one exists
}

export interface ScheduleBlock {
  id: ID
  label: string
  start: string // "08:20"
  end: string
  kind: 'class' | 'lunch' | 'practice' | 'other'
  classId?: ID
  location?: string
}

/* ---------------------------------- Swim ---------------------------------- */

export type SwimEvent = '50 Free' | '50 Back' | '50 Fly' | '100 Free'

export interface MeetEvent {
  event: SwimEvent
  eventNumber: number
  heat?: number
  lane?: number
  seedTime: number | null // seconds
  seedApproximate?: boolean
}

export interface Meet {
  id: ID
  name: string
  date: string // YYYY-MM-DD
  endDate?: string
  venue: string
  session: string
  warmUp: string // "7:30 AM"
  arrival: string
  events: MeetEvent[]
  notes: string[]
  status: 'upcoming' | 'past'
}

export interface SwimResult {
  id: ID
  meetId: ID
  event: SwimEvent
  date: string
  time: number // seconds
  approximate?: boolean
  place?: number
}

export interface BestTime {
  event: SwimEvent
  time: number
  approximate?: boolean
  date: string
  meetId: ID
  previous: number | null // previous best, for the drop column
  previousApproximate?: boolean
}

/* ---------------------------------- Study --------------------------------- */

export interface QuizStrictness {
  warn_at_events: number
  auto_submit_at_events: number
  one_at_a_time: boolean
  allow_back: boolean
}

export interface QuizQuestion {
  prompt: string
  options: string[]
  /** Present for the results/review layout only. No grading logic uses it. */
  correct_index: number
  explanation: string
}

export interface Quiz {
  id: ID
  title: string
  subject: string // full class name
  classId: ID
  strictness: QuizStrictness
  questions: QuizQuestion[]
  createdBy: 'Muse' | 'Joey'
  status: 'published' | 'pending-approval'
}

export interface IntegrityEvent {
  kind: 'tab-switch' | 'window-blur' | 'copy-attempt'
  at: string
  awaySeconds?: number
}

export interface QuizAttempt {
  id: ID
  quizId: ID
  date: string
  scorePercent: number
  correctCount: number
  durationSeconds: number
  integrity: IntegrityEvent[]
  /** Stored per-question outcome from the sample attempt (display only). */
  responses: { selectedIndex: number | null; result: 'correct' | 'incorrect' | 'skipped' }[]
}

/* ---------------------------------- Muse ---------------------------------- */

export interface DailyMessage {
  id: ID
  date: string
  author: 'Muse'
  body: string
  publishedAt: string | null
}

export type SyncSource = 'Schoology' | 'Calendar' | 'Muse push' | 'Weather' | 'SwimRVA'

export interface SyncStatus {
  source: SyncSource
  state: 'ok' | 'warning' | 'error'
  lastRun: string // ISO
  nextRun: string | null
  detail: string
  itemsChanged: number
}

export interface AuditEntry {
  id: ID
  actor: 'Muse' | 'Joey' | 'System'
  action: string
  target: string
  at: string
}

export interface ApiKey {
  id: ID
  label: string
  masked: string
  createdAt: string
  lastUsed: string
  permissions: { key: string; label: string; enabled: boolean }[]
}

/* ---------------------------------- Site ---------------------------------- */

export type HomeSectionId =
  | 'today'
  | 'favorites'
  | 'week'
  | 'homework'
  | 'tests'
  | 'nextMeet'
  | 'bestTimes'
  | 'chart'

export interface HomeSection {
  id: HomeSectionId
  label: string
  column: 'left' | 'center' | 'right'
  visible: boolean
}

export interface SiteConfig {
  siteName: string
  accent: string
  radius: number // px
  iconStyle: 'bare' | 'tile'
  homeSections: HomeSection[]
}

export interface VersionSnapshot {
  id: ID
  label: string
  at: string
  author: 'Joey' | 'Muse'
  summary: string
}

export interface CalendarEvent {
  id: ID
  title: string
  start: string // ISO datetime or date
  end?: string
  allDay?: boolean
  category: 'school' | 'test' | 'swim' | 'personal'
  location?: string
  href?: string
}

export interface Weather {
  tempF: number
  highF: number
  lowF: number
  condition: string
  clothingHint: string
  source: string
  syncedAt: string
}

export interface DeviceSession {
  id: ID
  device: string
  location: string
  lastActive: string
  current: boolean
}

export interface Passkey {
  id: ID
  name: string
  createdAt: string
  lastUsed: string
}
