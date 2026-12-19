/** 35.15 → "35.15"; 87.62 → "1:27.62"; approximate 79 → "≈1:19". */
export function swimTime(s: number, approximate = false): string {
  const m = Math.floor(s / 60)
  if (approximate) return `≈${m > 0 ? `${m}:${String(Math.round(s % 60)).padStart(2, '0')}` : Math.round(s)}`
  if (m === 0) return s.toFixed(2)
  return `${m}:${(s - m * 60).toFixed(2).padStart(5, '0')}`
}
