import { useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'

/**
 * The one popup style (Daylight sheet): centred, dim overlay, 16px radius,
 * no header or footer dividers. Click-off and Esc always close. Bottom sheet on phones.
 */
export function Sheet({
  open,
  onClose,
  title,
  children,
  actions,
  width = 460,
}: {
  open: boolean
  onClose: () => void
  title: string
  children?: ReactNode
  actions?: ReactNode
  width?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    const prev = document.activeElement as HTMLElement | null
    window.addEventListener('keydown', onKey)
    if (!ref.current?.contains(document.activeElement)) ref.current?.focus()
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
      <div className="sheet-wrap">
        <div ref={ref} className="sheet" role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} style={{ maxWidth: width }}>
          <button className="icon-btn sheet-close" aria-label="Close" onClick={onClose}>
            <X size={18} className="svg" />
          </button>
          <h2 className="sheet-title">{title}</h2>
          {children}
          {actions && <div className="sheet-actions">{actions}</div>}
        </div>
      </div>
    </>,
    document.body,
  )
}
