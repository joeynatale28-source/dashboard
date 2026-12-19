import type { ReactNode } from 'react'
import type { HomeSectionId } from '../../types'
import { usePreview } from '../../state/PreviewState'
import { TestStrip, TopStrip, WelcomeCard } from './HomeStrips'
import { BestTimesCard, FavoritesCard, FreeChartCard, HomeworkCard, NextMeetCard, TestsCard, TodayCard, WeekCard } from './HomeCards'
import { cx } from '../ui/primitives'

const cards: Record<HomeSectionId, () => ReactNode> = {
  today: () => <TodayCard />,
  favorites: () => <FavoritesCard />,
  week: () => <WeekCard />,
  homework: () => <HomeworkCard />,
  tests: () => <TestsCard />,
  nextMeet: () => <NextMeetCard />,
  bestTimes: () => <BestTimesCard />,
  chart: () => <FreeChartCard />,
}

/**
 * Phone collapse order (spec): test strip → today → homework → next meet →
 * favorites → week. Remaining cards slot in next to their closest relative.
 */
const phoneOrder: Record<HomeSectionId, string> = {
  today: 'order-2',
  homework: 'order-3',
  tests: 'order-4',
  nextMeet: 'order-5',
  bestTimes: 'order-6',
  chart: 'order-7',
  favorites: 'order-8',
  week: 'order-9',
}

/**
 * Glance-style three columns. Uses container queries (not viewport) so the
 * Admin preview can render the phone and desktop layouts side by side.
 */
export function HomeView() {
  const { site } = usePreview()
  const col = (c: 'left' | 'center' | 'right') => site.homeSections.filter((s) => s.column === c && s.visible)

  return (
    <div className="@container">
      <div className="space-y-3">
        <TopStrip />
        <TestStrip />
      </div>
      <div
        className={cx(
          'mt-3 flex flex-col gap-3',
          '@4xl:grid @4xl:grid-cols-[minmax(210px,240px)_minmax(0,1fr)_minmax(250px,290px)] @4xl:items-start @4xl:gap-4',
        )}
      >
        <div className="order-1 @4xl:col-span-3 @4xl:order-none">
          <WelcomeCard />
        </div>
        {(['left', 'center', 'right'] as const).map((c) => (
          <div key={c} className="contents @4xl:flex @4xl:flex-col @4xl:gap-4">
            {col(c).map((s) => (
              <div key={s.id} className={cx(phoneOrder[s.id], '@4xl:order-none')}>
                {cards[s.id]()}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
