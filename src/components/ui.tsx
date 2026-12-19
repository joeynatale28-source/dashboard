import type { ReactNode } from 'react'
import { Check as CheckIcon } from 'lucide-react'

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')

/** Every page: one centred column, same width everywhere. */
export function Page({ children }: { children: ReactNode }) {
  return <div className="page">{children}</div>
}

/** A section: small grey label over a hairline, then rows. */
export function Section({ label, aside, children }: { label: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section className="section">
      <div className="section-head">
        <h2 className="label">{label}</h2>
        {aside}
      </div>
      {children}
    </section>
  )
}

export function Fact({ k, v }: { k: string; v: ReactNode }) {
  return (
    <div className="fact">
      <span>{k}</span>
      <span>{v}</span>
    </div>
  )
}

export function Check({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={on}
      aria-label={label}
      className="check"
      onClick={(e) => {
        e.stopPropagation()
        onChange(!on)
      }}
    >
      {on && <CheckIcon size={13} strokeWidth={3} />}
    </button>
  )
}
