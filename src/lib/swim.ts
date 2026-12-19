/** 35.15 → "35.15", 79 → "1:19.00"; approximate times read "≈1:19". */
export function swimTime(s: number, approximate = false): string {
  const m = Math.floor(s / 60)
  if (approximate) return `≈${m > 0 ? `${m}:${String(Math.round(s % 60)).padStart(2, '0')}` : Math.round(s)}`
  if (m === 0) return s.toFixed(2)
  return `${m}:${(s - m * 60).toFixed(2).padStart(5, '0')}`
}

/** Improvement in seconds as plain text, always written the same way: "0.87s faster". */
export function drop(now: number, before: number | null, approximate = false): string | null {
  if (before == null || before <= now) return null
  const d = before - now
  return approximate ? `≈${Math.round(d)}s faster` : `${d.toFixed(2)}s faster`
}
