import { weekdayEvents, weekendEvents } from '../data/calendar'
import { isWeekend } from './school'
import type { CalEvent } from '../types'
export const calendarFor = (now: Date): CalEvent[] => (isWeekend(now) ? weekendEvents : weekdayEvents)
