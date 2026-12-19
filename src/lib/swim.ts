/** 35.15 -> "35.15", 79 -> "1:19.00" (approximate times are rendered "~1:19"). */
export function formatSwimTime(seconds: number, approximate = false): string {
  if (approximate) {
    const m = Math.floor(seconds / 60)
    const s = Math.round(seconds % 60)
    return m > 0 ? `~${m}:${String(s).padStart(2, '0')}` : `~${s}`
  }
  if (seconds < 60) return seconds.toFixed(2)
  const m = Math.floor(seconds / 60)
  const s = (seconds - m * 60).toFixed(2).padStart(5, '0')
  return `${m}:${s}`
}

export function formatDrop(current: number, previous: number | null, approximate = false): string {
  if (previous == null) return '—'
  const d = previous - current
  if (approximate) return `≈ −${d.toFixed(1)}`
  return `−${d.toFixed(2)}`
}

export function ordinal(n: number): string {
  const s = ['th', 'st', 'nd', 'rd']
  const v = n % 100
  return n + (s[(v - 20) % 10] || s[v] || s[0])
}
