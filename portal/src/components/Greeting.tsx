import { clothingAdvice, weather } from '../data/weather'
import { greetingFor, longDate } from '../lib/format'
import { breakNameFor, isWeekend, schoolDayNumber } from '../lib/school'

export function Greeting({ now, name, welcome }: { now: Date; name: string; welcome: string }) {
  const day = schoolDayNumber(now)
  const status = day ? `Day ${day}` : breakNameFor(now) ?? (isWeekend(now) ? 'Weekend' : 'No school')
  const line = `${longDate(now)} · ${status} · ${weather.tempF}° ${weather.condition} — ${clothingAdvice(weather.tempF, weather.condition)} if you head out.`
  return (
    <section aria-label="Greeting" className="pt-14 sm:pt-[88px]">
      <h1 className="m-0 text-[clamp(34px,5.4vw,48px)] font-[650] leading-[1.08] tracking-[-0.02em] [text-wrap:balance]">{greetingFor(now)}, {name}</h1>
      <p className="mb-0 mt-3 text-[15px] text-ink-2">{line}</p>
      {welcome.trim() && (
        <div data-slot="muse-welcome" className="mt-6 max-w-[58ch] text-[15px] leading-[1.6] text-ink-2">
          {welcome.split(/\n{2,}/).map((p, i) => <p key={i} className={i ? 'mt-3' : 'm-0'}>{p}</p>)}
        </div>
      )}
    </section>
  )
}
