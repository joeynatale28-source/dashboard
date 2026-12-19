import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { useEscape, useIsMobile } from '../lib/hooks'

function useRestoreFocus() {
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    return () => { prev?.focus?.() }
  }, [])
}

/** Floating sheet anchored to a corner icon on desktop; bottom sheet on mobile. */
export function Popover({ anchor, width, onClose, label, children }: {
  anchor: RefObject<HTMLElement | null>; width: number; onClose: () => void; label: string; children: ReactNode
}) {
  const mobile = useIsMobile()
  const [pos, setPos] = useState<{ top: number; right: number } | null>(null)
  const ref = useRef<HTMLDivElement>(null)
  useEscape(onClose)
  useRestoreFocus()
  useLayoutEffect(() => {
    const place = () => {
      const r = anchor.current?.getBoundingClientRect()
      if (!r) return
      const right = Math.max(12, Math.min(window.innerWidth - r.right, window.innerWidth - width - 12))
      setPos({ top: r.bottom + 8, right })
    }
    place(); window.addEventListener('resize', place); window.addEventListener('scroll', place, true)
    return () => { window.removeEventListener('resize', place); window.removeEventListener('scroll', place, true) }
  }, [anchor, width])
  useEffect(() => { ref.current?.focus({ preventScroll: true }) }, [])

  if (mobile) return createPortal(
    <>
      <div className="fixed inset-0 z-[60] fade-in" style={{ background: 'var(--scrim)' }} onPointerDown={onClose} />
      <div ref={ref} tabIndex={-1} role="dialog" aria-label={label} className="surface sheet-in fixed inset-x-0 bottom-0 z-[61] max-h-[84vh] overflow-y-auto outline-none scroll-quiet"
        style={{ borderRadius: '20px 20px 0 0', paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <div className="mx-auto mt-2 h-1 w-9 rounded-full bg-fill-p" aria-hidden />
        {children}
      </div>
    </>, document.body)

  return createPortal(
    <>
      <div className="fixed inset-0 z-40" onPointerDown={onClose} />
      {pos && (
        <div ref={ref} tabIndex={-1} role="dialog" aria-label={label} className="surface pop-in fixed z-50 max-h-[calc(100vh-96px)] overflow-y-auto outline-none scroll-quiet"
          style={{ top: pos.top, right: pos.right, width, transformOrigin: 'top right' }}>
          {children}
        </div>
      )}
    </>, document.body)
}

/** Centered dialog on desktop, bottom sheet on mobile. Click-off and Esc close. */
export function Modal({ onClose, label, width, height, children, z = 70 }: {
  onClose: () => void; label: string; width: number; height?: number; children: ReactNode; z?: number
}) {
  const mobile = useIsMobile()
  const ref = useRef<HTMLDivElement>(null)
  useEscape(onClose)
  useRestoreFocus()
  useEffect(() => {
    ref.current?.focus({ preventScroll: true })
    const o = document.body.style.overflow; document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = o }
  }, [])
  return createPortal(
    <div className={`fixed inset-0 fade-in ${mobile ? '' : 'flex items-center justify-center'}`} style={{ zIndex: z, background: 'var(--scrim)' }} onPointerDown={onClose}>
      <div ref={ref} tabIndex={-1} role="dialog" aria-modal aria-label={label} onPointerDown={e => e.stopPropagation()}
        className={`surface outline-none ${mobile ? 'sheet-in absolute inset-x-0 bottom-0 overflow-y-auto' : 'pop-in flex max-w-[calc(100vw-32px)] flex-col overflow-hidden'}`}
        style={mobile
          ? { borderRadius: '20px 20px 0 0', maxHeight: '92vh', height: height ? '92vh' : undefined }
          : { width, height, maxHeight: 'calc(100vh - 48px)', borderRadius: 20 }}>
        {children}
      </div>
    </div>, document.body)
}
