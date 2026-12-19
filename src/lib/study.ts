import type { IntegrityEvent } from '../types'

/** Formats the sample integrity events for display: "2 tab switches · 48s away". */
export function integritySummary(events: IntegrityEvent[]): string {
  if (events.length === 0) return 'No events'
  const tabs = events.filter((e) => e.kind === 'tab-switch').length
  const blur = events.filter((e) => e.kind === 'window-blur').length
  const copy = events.filter((e) => e.kind === 'copy-attempt').length
  const away = events.reduce((s, e) => s + (e.awaySeconds ?? 0), 0)
  const parts: string[] = []
  if (tabs) parts.push(`${tabs} tab switch${tabs > 1 ? 'es' : ''}`)
  if (blur) parts.push(`${blur} window blur${blur > 1 ? 's' : ''}`)
  if (copy) parts.push(`${copy} copy attempt${copy > 1 ? 's' : ''}`)
  if (away) parts.push(`${away}s away`)
  return parts.join(' · ')
}

export const formatDuration = (s: number) => `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, '0')}s`
