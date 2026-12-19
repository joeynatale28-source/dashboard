import { todayISO } from '../lib/dates'
import type { Weather } from '../types'

/** The real current date, read once at load. Every sample date is relative to it. */
export const TODAY = todayISO()

/** Sample weather until the weather sync exists. */
export const weather: Weather = { temp: 34, summary: 'Clear, high 46°', hint: 'Hoodie and a jacket for the bus stop.' }
