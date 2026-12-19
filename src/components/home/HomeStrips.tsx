import { Sun, Command, FlaskConical, Search, Sparkles } from 'lucide-react'
import { usePreview } from '../../state/PreviewState'
import { useToday } from '../../state/useToday'
import { weather } from '../../data/today'
import { tests } from '../../data/school'
import { classById } from '../../data/classes'
import { dailyMessages } from '../../data/muse'
import { fmt, isoDay, syncLabel } from '../../lib/dates'
import { SyncLabel } from '../ui/primitives'

/** Slim top strip: date, Day 1/2, weather + clothing hint, search. Not a banner. */
export function TopStrip() {
  const { today, dayType } = useToday()
  const { setPaletteOpen, testDay, setTestDay } = usePreview()
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line pb-3">
      <div className="flex items-baseline gap-2.5">
        <h1 className="text-[15px] font-semibold tracking-tight">{fmt.long(today)}</h1>
        {dayType && (
          <span className="rounded-full border border-line-strong px-2 py-px text-[11px] font-medium text-muted num">{dayType}</span>
        )}
      </div>
      <div className="flex min-w-0 items-center gap-2 text-[12.5px] text-muted">
        <Sun className="size-4 shrink-0 text-faint" />
        <span className="num shrink-0 text-fg">{weather.tempF}°</span>
        <span className="shrink-0 num">H {weather.highF}° · L {weather.lowF}°</span>
        <span className="hidden truncate text-faint sm:inline">· {weather.clothingHint}</span>
      </div>
      <div className="ml-auto flex items-center gap-1.5">
        <button
          onClick={() => setTestDay(!testDay)}
          title={testDay ? 'Preview a normal day (no test strip)' : 'Preview a test day'}
          aria-label="Toggle test-day preview"
          aria-pressed={testDay}
          className="inline-flex size-8 items-center justify-center rounded-inner text-faint hover:bg-hover hover:text-muted"
        >
          <FlaskConical className="size-3.5" />
        </button>
        <button
          onClick={() => setPaletteOpen(true)}
          className="inline-flex h-8 items-center gap-2 rounded-inner border border-line px-2.5 text-[12px] text-faint transition-colors hover:border-line-strong hover:text-muted"
        >
          <Search className="size-3.5" />
          <span className="hidden sm:inline">Search</span>
          <kbd className="hidden items-center gap-0.5 font-mono text-[10px] sm:inline-flex">
            <Command className="size-2.5" />K
          </kbd>
        </button>
      </div>
      <p className="w-full text-[12px] text-faint sm:hidden">{weather.clothingHint}</p>
    </div>
  )
}

/**
 * One line, only on test days. Returns null otherwise, so there's no gap.
 */
export function TestStrip() {
  const { today } = useToday()
  const todays = tests.filter((t) => isoDay(t.date) === today)
  if (todays.length === 0) return null
  const names = todays.map((t) => classById(t.classId).name)
  return (
    <div
      role="note"
      className="relative flex min-h-10 flex-wrap items-center gap-x-3 gap-y-0.5 py-2 @xl:flex-nowrap @xl:py-0 @xl:h-10 overflow-hidden rounded-card border border-[color-mix(in_oklab,var(--accent)_35%,var(--border))] bg-[linear-gradient(90deg,color-mix(in_oklab,var(--accent)_12%,transparent),transparent_70%)] px-pad"
    >
      <span className="shrink-0 font-serif text-[17px] leading-none italic text-fg">Test today</span>
      <span className="hidden text-faint @xl:inline">—</span>
      <span className="min-w-0 text-[13px] font-medium @xl:truncate">{names.join(', ')}.</span>
      <span aria-hidden className="ml-auto hidden shrink-0 font-mono text-[11px] text-[color-mix(in_oklab,var(--accent)_70%,var(--text-faint))] lg:inline">
        y − y₁ = m(x − x₁) · 4Al + 3O₂ → 2Al₂O₃
      </span>
    </div>
  )
}

export function WelcomeCard() {
  const { today } = useToday()
  const msg = dailyMessages.find((m) => m.date === today) ?? dailyMessages[0]
  return (
    <div className="flex items-start gap-3 rounded-card border border-line bg-surface px-pad py-3">
      <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-line-strong text-accent">
        <Sparkles className="size-3.5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[13.5px] leading-relaxed text-fg">{msg.body}</p>
        <div className="mt-1.5 flex items-center gap-2">
          <SyncLabel text={syncLabel('Muse', `${today}T06:00:00`, today)} />
        </div>
      </div>
    </div>
  )
}
