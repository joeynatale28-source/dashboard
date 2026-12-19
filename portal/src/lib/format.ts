const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']
const WEEKDAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
export const monthName = (d: Date) => MONTHS[d.getMonth()]
export const weekdayName = (d: Date) => WEEKDAYS[d.getDay()]
export const weekdayShort = (d: Date) => WEEKDAYS[d.getDay()].slice(0, 3)
export const longDate = (d: Date) => `${weekdayName(d)}, ${monthName(d)} ${d.getDate()}`
export const shortDate = (d: Date) => `${monthName(d).slice(0, 3)} ${d.getDate()}`
export const dayKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const parseKey = (k: string) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d) }
export const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate())
export const addDays = (d: Date, n: number) => { const x = startOfDay(d); x.setDate(x.getDate() + n); return x }
export const diffDays = (a: Date, b: Date) => Math.round((startOfDay(a).getTime() - startOfDay(b).getTime()) / 86400000)

export function minutesLabel(min: number): string {
  const h24 = Math.floor(min / 60), m = min % 60
  const h = h24 % 12 === 0 ? 12 : h24 % 12
  return `${h}:${String(m).padStart(2, '0')} ${h24 < 12 ? 'AM' : 'PM'}`
}
export const timeLabel = (d: Date) => minutesLabel(d.getHours() * 60 + d.getMinutes())
export const nowMinutes = (d: Date) => d.getHours() * 60 + d.getMinutes()

/** Time today, "Yesterday", weekday this week, or a short date. */
export function stamp(minutesAgo: number, now: Date): string {
  const at = new Date(now.getTime() - minutesAgo * 60000)
  const dd = diffDays(now, at)
  if (dd <= 0) return timeLabel(at)
  if (dd === 1) return 'Yesterday'
  if (dd < 7) return weekdayShort(at)
  return shortDate(at)
}
/** Label for a future date: Today, Tomorrow, weekday within a week, else short date. */
export function dueLabel(d: Date, now: Date): string {
  const dd = diffDays(d, now)
  if (dd <= 0) return 'Today'
  if (dd === 1) return 'Tomorrow'
  if (dd < 7) return weekdayShort(d)
  return shortDate(d)
}
export const greetingFor = (d: Date) => (d.getHours() < 12 ? 'Good morning' : d.getHours() < 17 ? 'Good afternoon' : 'Good evening')
