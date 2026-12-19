/** Pure formatting helpers. No clock reads: "today" comes from src/data/today.ts. */

const toDate = (iso: string) => new Date(iso.length === 10 ? iso + 'T12:00:00' : iso)

export const isoDay = (iso: string) => iso.slice(0, 10)

export function addDays(dayISO: string, n: number): string {
  const d = toDate(dayISO)
  d.setDate(d.getDate() + n)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function daysBetween(fromISO: string, toISO: string): number {
  const a = toDate(isoDay(fromISO)).getTime()
  const b = toDate(isoDay(toISO)).getTime()
  return Math.round((b - a) / 86400000)
}

export const fmt = {
  weekday: (iso: string) => toDate(iso).toLocaleDateString('en-US', { weekday: 'long' }),
  weekdayShort: (iso: string) => toDate(iso).toLocaleDateString('en-US', { weekday: 'short' }),
  monthDay: (iso: string) => toDate(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
  monthDayYear: (iso: string) => toDate(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  long: (iso: string) => toDate(iso).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }),
  medium: (iso: string) => toDate(iso).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
  monthYear: (iso: string) => toDate(iso).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
  dayNum: (iso: string) => toDate(iso).getDate(),
  time: (iso: string) => toDate(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
  /** "08:20" -> "8:20" */
  clock: (hhmm: string) => {
    const [h, m] = hhmm.split(':').map(Number)
    const h12 = h % 12 === 0 ? 12 : h % 12
    return `${h12}:${String(m).padStart(2, '0')}`
  },
  clockAmPm: (hhmm: string) => {
    const [h, m] = hhmm.split(':').map(Number)
    const h12 = h % 12 === 0 ? 12 : h % 12
    return `${h12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`
  },
}

/** "Due 11:59 PM" style label relative to a reference day. */
export function relativeDay(iso: string, todayISO: string): string {
  const diff = daysBetween(todayISO, iso)
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Tomorrow'
  if (diff === -1) return 'Yesterday'
  if (diff < 0) return `${-diff} days ago`
  if (diff < 7) return fmt.weekday(iso)
  return fmt.medium(iso)
}

/** Sample "last synced" label: "Schoology · 5:02 AM" or "SwimRVA · Dec 19". */
export function syncLabel(source: string, syncedAt: string, todayISO: string): string {
  const sameDay = isoDay(syncedAt) === todayISO
  return `${source} · ${sameDay ? fmt.time(syncedAt) : fmt.monthDay(syncedAt)}`
}
