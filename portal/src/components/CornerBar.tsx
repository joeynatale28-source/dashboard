import type React from 'react'
import { Grip, Mail, Calendar, Plus, Settings as Gear } from 'lucide-react'
import type { RefObject } from 'react'

export type CornerId = 'mail' | 'calendar' | 'add' | 'waffle' | 'gear'
export type CornerRefs = Record<CornerId, RefObject<HTMLButtonElement | null>>

export function CornerBar({ wordmark, unread, open, refs, onToggle }: {
  wordmark: string; unread: number; open: string | null; refs: CornerRefs; onToggle: (id: CornerId) => void
}) {
  const btn = (id: CornerId, label: string, icon: React.ReactElement, extra?: React.ReactElement) => (
    <button ref={refs[id]} type="button" className="icon-btn tx" aria-label={label} aria-haspopup="dialog" aria-expanded={open === id} onClick={() => onToggle(id)}>
      {icon}{extra}
    </button>
  )
  const ic = { size: 20, strokeWidth: 1.6, 'aria-hidden': true } as const
  return (
    <header className="relative z-50 mx-auto flex w-full max-w-[960px] items-center justify-between px-4 pt-4 sm:px-8 sm:pt-6">
      <a href="/" className="text-[15px] font-semibold tracking-[-0.01em] text-ink">{wordmark}</a>
      <nav aria-label="Portal" className="-mr-1 flex items-center sm:gap-0.5">
        {btn('mail', unread ? `Mail, ${unread} unread` : 'Mail', <Mail {...ic} />,
          unread > 0 ? <span className="absolute right-0 top-0 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[12px] font-semibold leading-none text-[color:var(--on-accent)] max-sm:right-1 max-sm:top-1">{unread}</span> : undefined)}
        {btn('calendar', 'Today’s calendar', <Calendar {...ic} />)}
        {btn('add', 'Create', <Plus {...ic} />)}
        {btn('waffle', 'All apps', <Grip {...ic} />)}
        {btn('gear', 'Settings and portal', <Gear {...ic} />)}
      </nav>
    </header>
  )
}
