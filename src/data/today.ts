import { toISO } from '../lib/dates'
import type { Weather } from '../types'

/** The real current date, read once at load. Every sample date is placed relative to it. */
export const TODAY = toISO(new Date())

/** Sample weather until the weather source is connected. */
export const weather: Weather = { temp: 34, summary: 'clear, high of 46°', advice: 'Hoodie and a jacket.' }
