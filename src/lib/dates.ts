/**
 * Date helpers, local time. "Today" is the real date, so sample data never
 * freezes. One date format everywhere: "Mon, Jan 4" (plus the year when it
 * isn't this year).
 */

const pad = (n: number) => String(n).padStart(2, '0')
export const toISO = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
const parse = (iso: string) => new Date(iso.length === 10 ? `${iso}T12:00` : iso)

export const dayOf = (iso: string) => iso.slice(0, 10)
export const at = (day: string, hhmm: string) => `${day}T${hhmm}`

export function addDays(iso: string, n: number): string {
  const d = parse(dayOf(iso))
  d.setDate(d.getDate() + n)
  return toISO(d)
}

export const weekday = (iso: string) => parse(iso).getDay() // 0 Sun … 6 Sat
export const isWeekend = (iso: string) => weekday(iso) === 0 || weekday(iso) === 6
export const daysBetween = (a: string, b: string) => Math.round((parse(dayOf(b)).getTime() - parse(dayOf(a)).getTime()) / 86400000)

/** "Mon, Jan 4"; the year is added only when the date is more than six months away. */
export function date(iso: string, today: string): string {
  const d = parse(dayOf(iso))
  const far = Math.abs(daysBetween(today, iso)) > 183
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', ...(far ? { year: 'numeric' } : {}) })
}

/** "Saturday, December 19" for the greeting line. */
export const longDate = (iso: string) => parse(iso).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })

/** "8:20" or "18:45" → "8:20 AM" / "6:45 PM". */
export function clock(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number)
  return `${h % 12 || 12}:${pad(m)} ${h < 12 ? 'AM' : 'PM'}`
}
export const timeOf = (iso: string) => clock(iso.slice(11, 16))

export type DayPart = 'morning' | 'afternoon' | 'evening'
export function dayPart(d: Date): DayPart {
  const h = d.getHours()
  return h >= 5 && h < 12 ? 'morning' : h >= 12 && h < 17 ? 'afternoon' : 'evening'
}
