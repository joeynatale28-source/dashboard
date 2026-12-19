/**
 * Date helpers. "Today" is the real current date at runtime, so nothing in
 * the sample data freezes or rots. All helpers work in local time.
 */

const pad = (n: number) => String(n).padStart(2, '0')
export const toISO = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
const parse = (iso: string) => new Date(iso.length === 10 ? `${iso}T12:00` : iso)

export const now = () => new Date()
export const todayISO = () => toISO(now())
export const dayOf = (iso: string) => iso.slice(0, 10)

export function addDays(iso: string, n: number): string {
  const d = parse(dayOf(iso))
  d.setDate(d.getDate() + n)
  return toISO(d)
}

export const weekday = (iso: string) => parse(iso).getDay() // 0 Sun … 6 Sat
export const isWeekend = (iso: string) => weekday(iso) === 0 || weekday(iso) === 6

export function daysBetween(a: string, b: string): number {
  return Math.round((parse(dayOf(b)).getTime() - parse(dayOf(a)).getTime()) / 86400000)
}

/** The n-th school day (Mon–Fri) from `from`. n = 0 is `from` itself if it's a weekday. */
export function schoolDay(from: string, n: number): string {
  let d = from
  while (isWeekend(d)) d = addDays(d, 1)
  let left = n
  while (left > 0) {
    d = addDays(d, 1)
    if (!isWeekend(d)) left--
  }
  return d
}

export const at = (day: string, hhmm: string) => `${day}T${hhmm}`

export const fmt = {
  weekday: (iso: string) => parse(iso).toLocaleDateString('en-US', { weekday: 'long' }),
  wd: (iso: string) => parse(iso).toLocaleDateString('en-US', { weekday: 'short' }),
  md: (iso: string) => parse(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
  mdy: (iso: string) => parse(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  long: (iso: string) => parse(iso).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }),
  wmd: (iso: string) => parse(iso).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
  month: (iso: string) => parse(iso).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
  day: (iso: string) => parse(iso).getDate(),
  time: (iso: string) => parse(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
  clock: (hhmm: string) => {
    const [h, m] = hhmm.split(':').map(Number)
    return `${h % 12 || 12}:${pad(m)} ${h < 12 ? 'AM' : 'PM'}`
  },
}

/** "Today", "Tomorrow", "Friday", or "Mon, Jan 12". */
export function relDay(iso: string, today = todayISO()): string {
  const d = daysBetween(today, iso)
  if (d === 0) return 'Today'
  if (d === 1) return 'Tomorrow'
  if (d === -1) return 'Yesterday'
  if (d > 1 && d < 7) return fmt.weekday(iso)
  return fmt.wmd(iso)
}

export function greeting(d = now()): string {
  const h = d.getHours()
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
}
