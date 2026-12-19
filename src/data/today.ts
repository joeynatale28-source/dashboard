import type { DayType, Weather } from '../types'

/**
 * The sample "today". Pinned so every state renders predictably:
 * Monday, Jan 4, 2027 is a Day 1 school day with two tests, a practice night,
 * and the next meet twelve days out. The logic pass replaces this with the
 * real clock.
 */
export const SAMPLE_TODAY = '2027-01-04'
export const SAMPLE_NOW = '2027-01-04T06:42:00'

/** A day with no tests, for previewing the strip's absent state. */
export const SAMPLE_NON_TEST_DAY = '2027-01-05'

/** Day 1 / Day 2 rotation for the sample weeks (school days only). */
export const dayRotation: Record<string, DayType> = {
  '2027-01-04': 'Day 1',
  '2027-01-05': 'Day 2',
  '2027-01-06': 'Day 1',
  '2027-01-07': 'Day 2',
  '2027-01-08': 'Day 1',
  '2027-01-11': 'Day 2',
  '2027-01-12': 'Day 1',
  '2027-01-13': 'Day 2',
  '2027-01-14': 'Day 1',
  '2027-01-15': 'Day 2',
}

export const weather: Weather = {
  tempF: 31,
  highF: 46,
  lowF: 28,
  condition: 'Clear',
  clothingHint: 'Hoodie plus your jacket for the bus stop, you can drop the jacket by lunch.',
  source: 'Weather',
  syncedAt: '2027-01-04T05:10:00',
}
