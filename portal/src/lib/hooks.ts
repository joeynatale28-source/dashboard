import { useCallback, useEffect, useRef, useState } from 'react'

/** Real clock. `?now=2026-12-14T10:00` shifts it for previewing other days (local only). */
export function useNow(tickMs = 30000): Date {
  const [offset] = useState(() => {
    const p = typeof location !== 'undefined' ? new URLSearchParams(location.search).get('now') : null
    const t = p ? new Date(p).getTime() : NaN
    return Number.isNaN(t) ? 0 : t - Date.now()
  })
  const [, force] = useState(0)
  useEffect(() => { const id = setInterval(() => force(n => n + 1), tickMs); return () => clearInterval(id) }, [tickMs])
  return new Date(Date.now() + offset)
}

export function usePersisted<T>(key: string, initial: T): [T, (v: T) => void] {
  const [v, setV] = useState<T>(() => {
    try { const raw = localStorage.getItem(key); if (raw) return { ...(initial as object), ...JSON.parse(raw) } as T } catch { /* ignore */ }
    return initial
  })
  const set = useCallback((n: T) => { setV(n); try { localStorage.setItem(key, JSON.stringify(n)) } catch { /* ignore */ } }, [key])
  return [v, set]
}

export function useIsMobile(): boolean {
  const q = '(max-width: 640px)'
  const [m, setM] = useState(() => typeof matchMedia !== 'undefined' && matchMedia(q).matches)
  useEffect(() => { const mq = matchMedia(q); const f = () => setM(mq.matches); mq.addEventListener('change', f); return () => mq.removeEventListener('change', f) }, [])
  return m
}

// Esc closes only the top-most overlay.
const stack: number[] = []
let uid = 0
export function useEscape(onClose: () => void, active = true) {
  const cb = useRef(onClose); cb.current = onClose
  useEffect(() => {
    if (!active) return
    const id = ++uid; stack.push(id)
    const f = (e: KeyboardEvent) => { if (e.key === 'Escape' && stack[stack.length - 1] === id) { e.stopPropagation(); cb.current() } }
    document.addEventListener('keydown', f)
    return () => { document.removeEventListener('keydown', f); stack.splice(stack.indexOf(id), 1) }
  }, [active])
}

/** Pointer-based reorder (mouse + touch). Handles carry data-attr ids on their row/tile. */
export function useReorder(attr: string, move: (dragId: string, overId: string) => void, step?: (id: string, dir: -1 | 1) => void) {
  const [dragId, setDragId] = useState<string | null>(null)
  const last = useRef<string | null>(null)
  const mv = useRef(move); mv.current = move
  useEffect(() => {
    if (!dragId) return
    const onMove = (e: PointerEvent) => {
      const el = (document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null)?.closest<HTMLElement>(`[${attr}]`)
      const over = el?.getAttribute(attr) ?? null
      if (!over || over === dragId) { last.current = null; return }
      if (over === last.current) return
      last.current = over; mv.current(dragId, over)
    }
    const up = () => { setDragId(null); last.current = null }
    window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up)
    return () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up) }
  }, [dragId, attr])
  const handle = (id: string) => ({
    onPointerDown: (e: React.PointerEvent) => { e.preventDefault(); setDragId(id) },
    onKeyDown: (e: React.KeyboardEvent) => {
      if (!step) return
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); step(id, -1) }
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); step(id, 1) }
    },
    style: { touchAction: 'none', cursor: dragId === id ? 'grabbing' : 'grab' } as React.CSSProperties,
  })
  return { dragId, handle }
}
