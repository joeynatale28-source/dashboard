import type { DeviceSession, Passkey } from '../types'

export const profile = { displayName: 'Joey', fullName: 'Joey Natale', initials: 'JN', grade: '7th grade' }

export const passkeys: Passkey[] = [
  { id: 'pk-1', name: 'MacBook Air · Touch ID', createdAt: '2026-12-05', lastUsed: '2027-01-04T06:41:00' },
  { id: 'pk-2', name: 'iPhone · Face ID', createdAt: '2026-12-05', lastUsed: '2027-01-03T21:10:00' },
]

export const sessions: DeviceSession[] = [
  { id: 's-1', device: 'Safari on MacBook Air', location: 'Richmond, VA', lastActive: '2027-01-04T06:42:00', current: true },
  { id: 's-2', device: 'Safari on iPhone', location: 'Richmond, VA', lastActive: '2027-01-03T21:10:00', current: false },
  { id: 's-3', device: 'Chrome on school Chromebook', location: 'Richmond, VA', lastActive: '2026-12-18T14:02:00', current: false },
]

export const notificationPrefs = [
  { key: 'morning', label: 'Morning summary', description: 'Muse’s welcome message at 6:00 AM', enabled: true },
  { key: 'due', label: 'Homework due tonight', description: 'A reminder at 7:30 PM if anything is still open', enabled: true },
  { key: 'tests', label: 'Test tomorrow', description: 'The evening before a test, with a link to practice', enabled: true },
  { key: 'meets', label: 'Meet day', description: 'Warm-up time and arrival notes the night before', enabled: true },
  { key: 'muse', label: 'Muse needs approval', description: 'When Muse drafts a quiz for you to review', enabled: false },
  { key: 'sync', label: 'Sync problems', description: 'If Schoology or the calendar stops syncing', enabled: false },
]
