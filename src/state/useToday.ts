import { usePreview } from './PreviewState'
import { dayRotation, SAMPLE_NON_TEST_DAY, SAMPLE_TODAY } from '../data/today'
import type { DayType } from '../types'

/**
 * The day the UI treats as "today". The test-day preview flips between the
 * sample test day (Mon Jan 4) and a normal day (Tue Jan 5).
 */
export function useToday(): { today: string; dayType: DayType | null; nowTime: string } {
  const { testDay } = usePreview()
  const today = testDay ? SAMPLE_TODAY : SAMPLE_NON_TEST_DAY
  return { today, dayType: dayRotation[today] ?? null, nowTime: '06:42' }
}
