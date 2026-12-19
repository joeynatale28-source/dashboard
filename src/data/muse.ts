import type { AuditEntry, SyncStatus, WelcomeMessage } from '../types'
import { addDays, at, isWeekend } from '../lib/dates'
import { practiceOn } from './schedule'
import { TODAY } from './today'

export const MUSE = 'Muse'

/** One sample message, worded from today's actual sample data so it never contradicts the page. */
function welcomeFor(day: string): string {
  const practice = practiceOn(day)
  if (isWeekend(day)) {
    return 'No school today, Joey. Point-slope practice is due on your next Algebra day, so ten problems today keeps it light.'
  }
  return practice
    ? 'Morning, Joey. Write y − y₁ = m(x − x₁) once on the bus before Algebra. Practice is 6:45 tonight at SwimRVA-CSAC, so pack your bag before school.'
    : 'Morning, Joey. Write y − y₁ = m(x − x₁) once on the bus before Algebra. No practice tonight, so it’s a good night for the bridge sketch.'
}

export const welcome: WelcomeMessage = { date: TODAY, body: welcomeFor(TODAY) }

const ago = (days: number, time: string) => at(addDays(TODAY, -days), time)

export const syncStatus: SyncStatus[] = [
  { label: 'Schoology', state: 'ok', at: ago(0, '05:02'), detail: '9 assignments, 3 tests' },
  { label: 'Calendar', state: 'ok', at: ago(0, '05:30'), detail: 'Daylight' },
  { label: 'Weather', state: 'failed', at: ago(0, '06:10'), detail: 'Timed out, showing earlier values' },
]

export const audit: AuditEntry[] = [
  { id: 'e1', actor: 'Muse', action: 'Wrote welcome message', target: 'Today', at: ago(0, '06:00') },
  { id: 'e2', actor: 'Muse', action: 'Drafted quiz', target: 'The Outsiders — Chapters 1–6', at: ago(0, '05:58') },
  { id: 'e3', actor: 'System', action: 'Synced Schoology', target: '2 new assignments', at: ago(0, '05:02') },
  { id: 'e4', actor: 'Joey', action: 'Finished quiz', target: 'Chemical Reactions — Balancing', at: ago(1, '20:12') },
  { id: 'e5', actor: 'Muse', action: 'Added homework', target: 'Unidad 3 flashcards', at: ago(1, '18:41') },
  { id: 'e6', actor: 'System', action: 'Imported swim results', target: 'Tacky Sweater Showdown', at: '2026-12-19T09:14' },
]
