import { useEffect, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import { ArrowUpRight, Check, ChevronRight, RefreshCw, X, type LucideIcon } from 'lucide-react'
import type { ItemSource, SubmissionStatus } from '../../types'

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')

/* --------------------------------- Card ---------------------------------- */

export function Card({
  children,
  className,
  to,
  label,
}: {
  children: ReactNode
  className?: string
  /** Clicking empty space in the card goes here. Inner links/buttons keep their own behavior. */
  to?: string
  label?: string
}) {
  const navigate = useNavigate()
  const base = cx('rounded-card border border-line bg-surface', className)
  if (!to) return <section className={base}>{children}</section>
  return (
    <section
      aria-label={label}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('a,button,input,select,textarea,label,[role="checkbox"]')) return
        navigate(to)
      }}
      className={cx(base, 'group cursor-pointer transition-colors hover:border-line-strong')}
    >
      {children}
    </section>
  )
}

export function CardHeader({
  title,
  sync,
  action,
  to,
}: {
  title: string
  sync?: string
  action?: ReactNode
  to?: string
}) {
  return (
    <div className="flex min-h-11 items-center gap-2 px-pad pt-pad pb-2">
      {to ? (
        <RouterLink to={to} className="inline-flex items-center gap-1 text-[12px] font-medium text-muted hover:text-fg">
          {title}
          <ChevronRight className="size-3.5 -translate-x-0.5 text-faint opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
        </RouterLink>
      ) : (
        <h2 className="text-[12px] font-medium text-muted">{title}</h2>
      )}
      <div className="ml-auto flex items-center gap-2">
        {sync && <SyncLabel text={sync} />}
        {action}
      </div>
    </div>
  )
}

/** Freshness label, sample text for now ("Schoology · 5:02 AM"). */
export function SyncLabel({ text, state = 'ok' }: { text: string; state?: 'ok' | 'warning' | 'error' }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] text-faint num">
      <span
        className={cx(
          'size-1.5 rounded-full',
          state === 'ok' && 'bg-[color-mix(in_oklab,var(--success)_80%,transparent)]',
          state === 'warning' && 'bg-warning',
          state === 'error' && 'bg-danger',
        )}
      />
      {text}
    </span>
  )
}

/* -------------------------------- Buttons -------------------------------- */

type BtnVariant = 'primary' | 'secondary' | 'ghost' | 'danger'

export function btnClass(variant: BtnVariant = 'secondary', size: 'sm' | 'md' = 'md', className?: string) {
  return cx(
    'inline-flex select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-inner font-medium transition-colors disabled:opacity-40',
    size === 'sm' ? 'h-7 px-2.5 text-[12px]' : 'h-9 px-3.5 text-[13px]',
    variant === 'primary' && 'bg-accent text-[var(--accent-contrast)] hover:brightness-110 active:brightness-95',
    variant === 'secondary' && 'border border-line-strong bg-raised text-fg hover:bg-hover',
    variant === 'ghost' && 'text-muted hover:bg-hover hover:text-fg',
    variant === 'danger' && 'border border-line-strong text-danger hover:bg-[color-mix(in_oklab,var(--danger)_10%,transparent)]',
    className,
  )
}

export function Button({
  variant = 'secondary',
  size = 'md',
  icon: Icon,
  children,
  className,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: BtnVariant
  size?: 'sm' | 'md'
  icon?: LucideIcon
}) {
  return (
    <button {...rest} className={btnClass(variant, size, className)}>
      {Icon && <Icon className={size === 'sm' ? 'size-3.5' : 'size-4'} />}
      {children}
    </button>
  )
}

/** Router link styled as a button (no nested interactive elements). */
export function LinkButton({
  to,
  variant = 'secondary',
  size = 'md',
  icon: Icon,
  children,
  className,
}: {
  to: string
  variant?: BtnVariant
  size?: 'sm' | 'md'
  icon?: LucideIcon
  children: ReactNode
  className?: string
}) {
  return (
    <RouterLink to={to} className={btnClass(variant, size, className)}>
      {Icon && <Icon className={size === 'sm' ? 'size-3.5' : 'size-4'} />}
      {children}
    </RouterLink>
  )
}

export function IconButton({
  icon: Icon,
  label,
  className,
  active,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { icon: LucideIcon; label: string; active?: boolean }) {
  return (
    <button
      {...rest}
      aria-label={label}
      title={label}
      className={cx(
        'inline-flex size-8 shrink-0 items-center justify-center rounded-inner text-muted transition-colors hover:bg-hover hover:text-fg disabled:opacity-40',
        active && 'bg-hover text-fg',
        className,
      )}
    >
      <Icon className="size-4" />
    </button>
  )
}

/** External link that always opens in a new tab. Never iframed. */
export function ExternalLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer noopener" className={className}>
      {children}
    </a>
  )
}

export function ExternalHint() {
  return <ArrowUpRight className="size-3.5 text-faint transition-colors group-hover:text-fg" />
}

/** Refresh button that spins briefly. Fetches nothing. */
export function RefreshButton({ label = 'Refresh' }: { label?: string }) {
  const [spinning, setSpinning] = useState(0)
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault()
        setSpinning((n) => n + 1)
      }}
      aria-label={label}
      title={`${label} (preview, nothing syncs yet)`}
      className="inline-flex size-7 items-center justify-center rounded-inner text-muted hover:bg-hover hover:text-fg"
    >
      <RefreshCw key={spinning} className={cx('size-3.5', spinning > 0 && 'spin-once')} />
    </button>
  )
}

/* -------------------------------- Badges --------------------------------- */

export function ClassDot({ color, className }: { color: string; className?: string }) {
  return <span className={cx('inline-block size-2 shrink-0 rounded-full', className)} style={{ background: color }} />
}

export function Badge({ children, tone = 'neutral', className }: { children: ReactNode; tone?: 'neutral' | 'accent' | 'warning' | 'danger' | 'success'; className?: string }) {
  return (
    <span
      className={cx(
        'inline-flex h-5 items-center gap-1 whitespace-nowrap rounded-full px-2 text-[11px] font-medium',
        tone === 'neutral' && 'bg-raised text-muted ring-1 ring-line-strong ring-inset',
        tone === 'accent' && 'bg-[color-mix(in_oklab,var(--accent)_16%,transparent)] text-accent',
        tone === 'warning' && 'bg-[color-mix(in_oklab,var(--warning)_14%,transparent)] text-warning',
        tone === 'danger' && 'bg-[color-mix(in_oklab,var(--danger)_14%,transparent)] text-danger',
        tone === 'success' && 'bg-[color-mix(in_oklab,var(--success)_14%,transparent)] text-success',
        className,
      )}
    >
      {children}
    </span>
  )
}

export function SourceBadge({ source }: { source: ItemSource }) {
  return <Badge tone={source === 'Muse' ? 'accent' : 'neutral'}>{source}</Badge>
}

export function SubmissionChip({ status }: { status: SubmissionStatus }) {
  if (status === 'Submitted') return <Badge tone="success">Submitted</Badge>
  if (status === 'Not submitted') return <Badge tone="warning">Not submitted</Badge>
  return <span className="w-5 text-center text-[11px] text-faint" title="Unknown">—</span>
}

/* -------------------------------- Inputs --------------------------------- */

export function Checkbox({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        onChange(!checked)
      }}
      className={cx(
        'relative inline-flex size-[18px] shrink-0 items-center justify-center rounded-[5px] border transition-colors before:absolute before:-inset-2.5',
        checked ? 'border-accent bg-accent text-[var(--accent-contrast)]' : 'border-line-strong hover:border-muted',
      )}
    >
      {checked && <Check className="size-3" strokeWidth={3} />}
    </button>
  )
}

export function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cx(
        'relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors',
        checked ? 'bg-accent' : 'bg-line-strong',
      )}
    >
      <span className={cx('size-4 rounded-full bg-white shadow transition-transform', checked ? 'translate-x-[18px]' : 'translate-x-0.5')} />
    </button>
  )
}

export function Segmented<T extends string>({
  value,
  onChange,
  options,
  size = 'md',
  label,
}: {
  value: T
  onChange: (v: T) => void
  options: { value: T; label: ReactNode }[]
  size?: 'sm' | 'md'
  label: string
}) {
  return (
    <div role="tablist" aria-label={label} className="inline-flex rounded-inner border border-line bg-surface p-0.5">
      {options.map((o) => (
        <button
          key={o.value}
          role="tab"
          aria-selected={value === o.value}
          onClick={() => onChange(o.value)}
          className={cx(
            'inline-flex items-center gap-1.5 rounded-[calc(var(--radius)*0.5)] font-medium transition-colors',
            size === 'sm' ? 'h-6 px-2 text-[11px]' : 'h-7 px-3 text-[12px]',
            value === o.value ? 'bg-raised text-fg ring-1 ring-line-strong' : 'text-muted hover:text-fg',
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function Tabs<T extends string>({
  value,
  onChange,
  tabs,
}: {
  value: T
  onChange: (v: T) => void
  tabs: { value: T; label: string; icon?: LucideIcon }[]
}) {
  return (
    <div role="tablist" className="scrollbar-none -mx-1 flex gap-1 overflow-x-auto border-b border-line px-1">
      {tabs.map((t) => (
        <button
          key={t.value}
          role="tab"
          aria-selected={value === t.value}
          onClick={() => onChange(t.value)}
          className={cx(
            '-mb-px inline-flex h-10 shrink-0 items-center gap-1.5 border-b-2 px-3 text-[13px] font-medium transition-colors',
            value === t.value ? 'border-accent text-fg' : 'border-transparent text-muted hover:text-fg',
          )}
        >
          {t.icon && <t.icon className="size-4" />}
          {t.label}
        </button>
      ))}
    </div>
  )
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="block text-[12px] font-medium text-muted">{label}</span>
      {children}
      {hint && <span className="block text-[11px] text-faint">{hint}</span>}
    </label>
  )
}

/* ----------------------------- Modal / Drawer ---------------------------- */

export function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  side = false,
  wide = false,
}: {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  footer?: ReactNode
  side?: boolean
  wide?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    ref.current?.focus()
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]" onClick={onClose} />
      <div
        ref={ref}
        tabIndex={-1}
        className={cx(
          'fade-in relative flex max-h-[92dvh] w-full flex-col border border-line-strong bg-surface shadow-2xl outline-none',
          side
            ? 'rounded-t-card sm:fixed sm:inset-y-0 sm:right-0 sm:max-h-none sm:max-w-md sm:rounded-none sm:border-y-0 sm:border-r-0'
            : cx('rounded-t-card sm:rounded-card', wide ? 'sm:max-w-2xl' : 'sm:max-w-lg'),
        )}
      >
        <div className="flex items-center gap-3 border-b border-line px-5 py-3.5">
          <h2 className="text-[14px] font-semibold">{title}</h2>
          <IconButton icon={X} label="Close" onClick={onClose} className="ml-auto -mr-2" />
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer && <div className="flex items-center justify-end gap-2 border-t border-line px-5 py-3">{footer}</div>}
      </div>
    </div>
  )
}

/* ------------------------------ Empty state ------------------------------ */

export function EmptyState({
  icon: Icon,
  title,
  body,
  action,
  compact,
}: {
  icon: LucideIcon
  title: string
  body?: string
  action?: ReactNode
  compact?: boolean
}) {
  return (
    <div className={cx('flex flex-col items-center justify-center text-center', compact ? 'gap-1.5 px-4 py-6' : 'gap-2 px-6 py-12')}>
      <span className="mb-1 inline-flex size-9 items-center justify-center rounded-full border border-line-strong text-muted">
        <Icon className="size-4" />
      </span>
      <p className="text-[13px] font-medium">{title}</p>
      {body && <p className="max-w-xs text-[12px] text-muted">{body}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  )
}

/* ------------------------------ Page header ------------------------------ */

export function PageHeader({
  title,
  subtitle,
  actions,
}: {
  title: string
  subtitle?: ReactNode
  actions?: ReactNode
}) {
  return (
    <header className="mb-6 flex flex-wrap items-end gap-3">
      <div className="min-w-0">
        <h1 className="text-[22px] font-semibold tracking-tight">{title}</h1>
        {subtitle && <p className="mt-0.5 text-[13px] text-muted">{subtitle}</p>}
      </div>
      {actions && <div className="ml-auto flex flex-wrap items-center gap-2">{actions}</div>}
    </header>
  )
}

/** Quiet confirmation text for preview-only submits. */
export function useFlash(ms = 1800): [boolean, () => void] {
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (!on) return
    const t = setTimeout(() => setOn(false), ms)
    return () => clearTimeout(t)
  }, [on, ms])
  return [on, () => setOn(true)]
}

export function PreviewNote({ children = 'UI preview. Changes aren’t saved yet.' }: { children?: ReactNode }) {
  return <p className="text-[11px] text-faint">{children}</p>
}
