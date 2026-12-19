import { useEffect, useRef, useState } from 'react'
import { Monitor, Smartphone } from 'lucide-react'
import { HomeView } from '../home/HomeView'
import { SiteMark } from '../layout/AppShell'
import { usePreview } from '../../state/PreviewState'
import { Segmented } from '../ui/primitives'

const DESKTOP_W = 1200
const PHONE_W = 390

/**
 * Renders the real Home view, scaled down, so accent/radius/section/site-name
 * changes are visible instantly. Home uses container queries, so the phone
 * frame shows the true phone collapse order. Non-interactive.
 */
export function LivePreview() {
  const { site } = usePreview()
  const [mode, setMode] = useState<'desktop' | 'phone'>('desktop')
  const box = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(320)
  useEffect(() => {
    if (!box.current) return
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width))
    ro.observe(box.current)
    return () => ro.disconnect()
  }, [])

  const inner = mode === 'desktop' ? DESKTOP_W : PHONE_W
  const frame = mode === 'desktop' ? w : Math.min(w, 300)
  const scale = frame / inner
  const height = mode === 'desktop' ? 560 : 600

  return (
    <div className="min-w-0 space-y-3">
      <div className="flex items-center gap-2">
        <span className="text-[12px] font-medium text-muted">Live preview</span>
        <span className="flex-1" />
        <Segmented
          size="sm"
          label="Preview width"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'desktop', label: <><Monitor className="size-3.5" /> Desktop</> },
            { value: 'phone', label: <><Smartphone className="size-3.5" /> Phone</> },
          ]}
        />
      </div>
      <div ref={box} className="flex w-full min-w-0 justify-center overflow-hidden">
        <div
          className="overflow-hidden border border-line-strong bg-bg"
          style={{ width: frame, height, borderRadius: mode === 'phone' ? 28 : 'var(--radius)' }}
        >
          <div className="flex h-7 items-center gap-1.5 border-b border-line px-3">
            <SiteMark size={11} />
            <span className="truncate text-[10.5px] font-medium">{site.siteName || 'Untitled'}</span>
          </div>
          <div className="pointer-events-none select-none" inert aria-hidden>
            <div style={{ width: inner, transform: `scale(${scale})`, transformOrigin: 'top left' }} className="p-5">
              <HomeView />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
