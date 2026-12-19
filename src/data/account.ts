import type { DeviceSession, Passkey } from '../types'
import { addDays, at } from '../lib/dates'
import { TODAY } from './today'

export const profile = { name: 'Joey', detail: '7th grade · SwimRVA Rapids', initials: 'J' }

export const passkeys: Passkey[] = [
  { id: 'pk1', name: 'MacBook Air', added: '2026-12-05' },
  { id: 'pk2', name: 'iPhone', added: '2026-12-05' },
]

export const sessions: DeviceSession[] = [
  { id: 's1', device: 'Safari on MacBook Air', lastActive: at(TODAY, '06:42'), current: true },
  { id: 's2', device: 'Safari on iPhone', lastActive: at(addDays(TODAY, -1), '21:10'), current: false },
]
