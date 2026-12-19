import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { Check, X, type LucideIcon } from 'lucide-react'

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')

/* ------------------------------ Page frame ------------------------------- */

/** One centred column, max 860px. 40px sides / 48px top on desktop. */
export function Page({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <div className={cx('view mx-auto w-full px-5 pt-8 pb-16 md:px-10 md:pt-12', wide ? 'max-w-[1240px]' : 'max-w-[860px]')}>{children}</div>
  )
}

export function PageHead({ title, sub, actions }: { title: string; sub?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-3">
      <div className="min-w-0 flex-1">
        <h1 className="t-title">{title}</h1>
        {sub && <p className="t-sub mt-0.5">{sub}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </header>
  )
}

/** A hairline-topped section with a quiet heading. */
export function Section({ title, aside, children, first }: { title: string; aside?: ReactNode; children: ReactNode; first?: boolean }) {
  return (
    <section className={cx(!first && 'mt-8 border-t border-line pt-6')}>
      <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-2 px-3">
        <h2 className="t-section flex-[1_0_auto]">{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  )
}

/* -------------------------------- Controls ------------------------------- */

export function Seg<T extends string>({ value, onChange, options, label }: { value: T; onChange: (v: T) => void; options: { value: T; label: string }[]; label: string }) {
  return (
    <div className="seg" role="tablist" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} role="tab" aria-selected={value === o.value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return <button type="button" role="switch" aria-checked={on} aria-label={label} className="tog" onClick={() => onChange(!on)} />
}

export function CheckCircle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="checkbox" aria-checked={on} aria-label={label} className="check" onClick={() => onChange(!on)}>
      {on && <Check size={13} strokeWidth={3} />}
    </button>
  )
}

export function Dot({ color, className }: { color: string; className?: string }) {
  return <span className={cx('dot', className)} style={{ background: color }} />
}

export function Empty({ icon: Icon, title, body, action }: { icon: LucideIcon; title: string; body?: string; action?: ReactNode }) {
  return (
    <div className="fade-in flex flex-col items-center px-6 py-10 text-center">
      <span className="mb-3 grid size-12 place-items-center rounded-2xl border border-line bg-panel text-ink2">
        <Icon size={20} strokeWidth={1.75} />
      </span>
      <p className="text-[15px] font-semibold">{title}</p>
      {body && <p className="t-sub mt-1 max-w-[34ch]">{body}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

/* --------------------------------- Dialog -------------------------------- */

/** Centred, calm dialog. Click-off and Esc close. Full-screen sheet on phones when `sheet`. */
export function Dialog({
  open,
  onClose,
  title,
  children,
  footer,
  width = 520,
  sheet = false,
  bare = false,
}: {
  open: boolean
  onClose: () => void
  title?: string
  children: ReactNode
  footer?: ReactNode
  width?: number
  sheet?: boolean
  bare?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const prev = document.activeElement as HTMLElement | null
    ref.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      prev?.focus?.()
    }
  }, [open, onClose])
  if (!open) return null
  return createPortal(
    <>
      <div className="scrim" onClick={onClose} />
      <div className="pointer-events-none fixed inset-0 z-[61] flex items-center justify-center p-0 sm:p-6">
        <div
          ref={ref}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className={cx(
            'dialog pop pointer-events-auto flex max-h-[calc(100dvh-48px)] w-full flex-col overflow-hidden outline-none',
            sheet ? 'h-dvh max-h-none rounded-none sm:h-auto sm:max-h-[calc(100dvh-48px)] sm:rounded-2xl' : 'mx-4',
          )}
          style={{ maxWidth: width }}
        >
          {!bare && title && (
            <div className="flex min-h-14 items-center gap-2 border-b border-line pr-3 pl-5">
              <h2 className="flex-1 text-[15.5px] font-semibold">{title}</h2>
              <button className="icon-btn" aria-label="Close" onClick={onClose}>
                <X size={18} strokeWidth={1.75} />
              </button>
            </div>
          )}
          <div className={cx('min-h-0 flex-1 overflow-y-auto', !bare && 'px-5 py-5')}>{children}</div>
          {footer && <div className="flex items-center justify-end gap-2 border-t border-line px-5 py-3">{footer}</div>}
        </div>
      </div>
    </>,
    document.body,
  )
}

/* ---------------------------------- Menu --------------------------------- */

export interface MenuItem {
  label: string
  icon?: LucideIcon
  onSelect: () => void
  danger?: boolean
  checked?: boolean
}

/** Frosted menu anchored to its trigger, flipped to stay on screen. */
export function Menu({ anchor, items, onClose }: { anchor: HTMLElement | null; items: MenuItem[]; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null)
  useLayoutEffect(() => {
    if (!anchor || !ref.current) return
    const a = anchor.getBoundingClientRect()
    const m = ref.current.getBoundingClientRect()
    let top = a.bottom + 6
    let left = a.right - m.width
    if (top + m.height > window.innerHeight - 8) top = a.top - m.height - 6
    left = Math.max(8, Math.min(left, window.innerWidth - m.width - 8))
    setPos({ top, left })
    ref.current.querySelector('button')?.focus()
  }, [anchor])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    const onDown = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && !anchor?.contains(e.target as Node) && onClose()
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('mousedown', onDown)
    }
  }, [onClose, anchor])
  if (!anchor) return null
  return createPortal(
    <div ref={ref} role="menu" className="menu fade-in" style={{ top: pos?.top ?? -999, left: pos?.left ?? -999 }}>
      {items.map((it) => (
        <button
          key={it.label}
          role="menuitem"
          className={cx(it.danger && 'danger')}
          onClick={() => {
            it.onSelect()
            onClose()
          }}
        >
          {it.icon && <it.icon size={17} strokeWidth={1.75} className={it.danger ? '' : 'text-ink2'} />}
          <span className="flex-1">{it.label}</span>
          {it.checked && <Check size={16} strokeWidth={2} />}
        </button>
      ))}
    </div>,
    document.body,
  )
}

/** Brief confirmation state for preview-only actions. */
export function useFlash(ms = 1600): [boolean, () => void] {
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (!on) return
    const t = setTimeout(() => setOn(false), ms)
    return () => clearTimeout(t)
  }, [on, ms])
  return [on, () => setOn(true)]
}

/** True while the media query matches. */
export function useMedia(query: string): boolean {
  const [on, setOn] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const f = () => setOn(mq.matches)
    mq.addEventListener('change', f)
    return () => mq.removeEventListener('change', f)
  }, [query])
  return on
}

/** Width of an element, kept current. */
export function useWidth<T extends HTMLElement>(): [RefObject<T | null>, number] {
  const ref = useRef<T>(null)
  const [w, setW] = useState(0)
  useLayoutEffect(() => {
    if (!ref.current) return
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width))
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])
  return [ref, w]
}
