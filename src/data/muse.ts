import type { ApiKey, AuditEntry, DailyMessage, SyncStatus } from '../types'

export const MUSE_NAME = 'Muse'

export const dailyMessages: DailyMessage[] = [
  {
    id: 'dm-today', date: '2027-01-04', author: 'Muse', publishedAt: '2027-01-04T06:00:00',
    body: 'Good morning, Joey. Two tests today: Algebra I first period and Physical Science last. Write y − y₁ = m(x − x₁) once on the bus and you’re set. Practice is 6:45 at SwimRVA-CSAC, so pack your bag before school.',
  },
  {
    id: 'dm-tomorrow', date: '2027-01-05', author: 'Muse', publishedAt: null,
    body: 'Day 2 today. Point-slope practice is due tonight, and your value scale is already in. Practice again at 6:45.',
  },
]

export const syncStatuses: SyncStatus[] = [
  { source: 'Schoology', state: 'ok', lastRun: '2027-01-04T05:02:00', nextRun: '2027-01-04T15:30:00', detail: '13 assignments, 4 tests checked', itemsChanged: 2 },
  { source: 'Calendar', state: 'ok', lastRun: '2027-01-04T05:30:00', nextRun: '2027-01-04T11:30:00', detail: 'Daylight · 3 calendars', itemsChanged: 1 },
  { source: 'Muse push', state: 'ok', lastRun: '2027-01-04T06:00:00', nextRun: '2027-01-05T06:00:00', detail: 'Welcome message + 1 quiz draft', itemsChanged: 2 },
  { source: 'Weather', state: 'error', lastRun: '2027-01-04T06:10:00', nextRun: '2027-01-04T06:40:00', detail: 'Timed out. Showing 5:10 AM values.', itemsChanged: 0 },
  { source: 'SwimRVA', state: 'warning', lastRun: '2026-12-19T09:14:00', nextRun: null, detail: 'Results posted for Dec 18. Heat sheets not out yet.', itemsChanged: 3 },
]

export const auditLog: AuditEntry[] = [
  { id: 'au-1', actor: 'Muse', action: 'Published welcome message', target: 'Mon, Jan 4', at: '2027-01-04T06:00:00' },
  { id: 'au-2', actor: 'Muse', action: 'Drafted quiz (needs approval)', target: 'The Outsiders — Chapters 1–6 Check', at: '2027-01-04T05:58:00' },
  { id: 'au-3', actor: 'System', action: 'Calendar sync', target: 'Daylight · 1 change', at: '2027-01-04T05:30:00' },
  { id: 'au-4', actor: 'System', action: 'Schoology sync', target: '2 new assignments', at: '2027-01-04T05:02:00' },
  { id: 'au-5', actor: 'Joey', action: 'Completed quiz', target: 'Chemical Reactions — Balancing Practice · 83%', at: '2027-01-03T20:12:00' },
  { id: 'au-6', actor: 'Joey', action: 'Completed quiz', target: 'Algebra I — Point-Slope Review · 78%', at: '2027-01-03T19:23:00' },
  { id: 'au-7', actor: 'Muse', action: 'Added homework item', target: 'Spanish · Unidad 3 flashcards', at: '2027-01-03T18:41:00' },
  { id: 'au-8', actor: 'Joey', action: 'Marked done', target: 'Art 7 · Value scale', at: '2027-01-03T17:05:00' },
  { id: 'au-9', actor: 'Muse', action: 'Drafted quiz (needs approval)', target: 'Chapter 4 — Markets & Prices Practice', at: '2027-01-03T06:02:00' },
  { id: 'au-10', actor: 'Joey', action: 'Reordered links', target: 'Favorites', at: '2027-01-02T21:30:00' },
  { id: 'au-11', actor: 'System', action: 'Swim results imported', target: 'Tacky Sweater Showdown · 3 swims', at: '2026-12-19T09:14:00' },
  { id: 'au-12', actor: 'Muse', action: 'Updated best time', target: '100 Free · ~1:19', at: '2026-12-19T09:15:00' },
]

export const apiKeys: ApiKey[] = [
  {
    id: 'key-muse', label: 'Muse (MCP)', masked: 'sample_••••••••••••7Q2c', createdAt: '2026-12-02T20:11:00', lastUsed: '2027-01-04T06:00:00',
    permissions: [
      { key: 'read.school', label: 'Read homework and tests', enabled: true },
      { key: 'write.homework', label: 'Add homework items', enabled: true },
      { key: 'write.quizzes', label: 'Draft quizzes (needs your approval)', enabled: true },
      { key: 'write.welcome', label: 'Write the daily welcome message', enabled: true },
      { key: 'read.swim', label: 'Read swim times', enabled: true },
      { key: 'write.links', label: 'Edit links', enabled: false },
    ],
  },
]
