import { useEffect, useState } from 'react'
import { Star, Trash2 } from 'lucide-react'
import type { Link, LinkCategory } from '../../types'
import { BrandIcon, brandIconKeys, brandIcons } from '../ui/BrandIcon'
import { Button, cx, Field, Modal, PreviewNote, Segmented, Switch } from '../ui/primitives'

export const CATEGORIES: LinkCategory[] = ['School', 'Swim', 'Apps', 'Dev']

/** Suggest a logo from the title (Heimdall-style auto-logo on add). */
export function guessIcon(title: string): string | null {
  const t = title.toLowerCase().replace(/\s+/g, '')
  const hit = brandIconKeys.find((k) => t.includes(k) || brandIcons[k].title.toLowerCase().replace(/\s+/g, '') === t)
  return hit ?? null
}

export function blankLink(category: LinkCategory = 'Apps'): Link {
  return { id: `new-${Math.random().toString(36).slice(2, 8)}`, title: '', url: '', category, icon: 'lincgo', iconScale: 1, favorite: false }
}

/** Logo picker grid of white icons + per-icon size nudge. Pure local state. */
export function LogoPicker({ value, scale, onChange, onScale }: { value: string; scale: number; onChange: (k: string) => void; onScale: (n: number) => void }) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-8">
        {brandIconKeys.map((k) => (
          <button
            key={k}
            type="button"
            title={brandIcons[k].title}
            aria-label={brandIcons[k].title}
            aria-pressed={value === k}
            onClick={() => onChange(k)}
            className={cx(
              'flex aspect-square items-center justify-center rounded-inner border transition-colors',
              value === k ? 'border-accent bg-[color-mix(in_oklab,var(--accent)_12%,transparent)]' : 'border-line hover:border-line-strong hover:bg-hover',
            )}
          >
            <BrandIcon icon={k} size={18} variant="bare" />
          </button>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <span className="w-16 text-[12px] text-muted">Size</span>
        <input type="range" min={0.7} max={1.3} step={0.05} value={scale} onChange={(e) => onScale(Number(e.target.value))} className="flex-1" aria-label="Icon size nudge" />
        <span className="w-10 text-right text-[12px] text-muted num">{Math.round(scale * 100)}%</span>
      </div>
    </div>
  )
}

export function LinkEditorModal({
  link,
  onClose,
  onSave,
  onDelete,
}: {
  link: Link | null
  onClose: () => void
  onSave: (l: Link) => void
  onDelete?: (id: string) => void
}) {
  const [draft, setDraft] = useState<Link | null>(link)
  const [iconTouched, setIconTouched] = useState(false)
  useEffect(() => {
    setDraft(link)
    setIconTouched(false)
  }, [link])
  if (!draft) return null
  const isNew = draft.id.startsWith('new-')
  const set = (patch: Partial<Link>) => setDraft((d) => (d ? { ...d, ...patch } : d))

  return (
    <Modal
      open={!!link}
      onClose={onClose}
      title={isNew ? 'Add link' : `Edit ${link?.title}`}
      wide
      footer={
        <>
          {!isNew && onDelete && (
            <Button variant="danger" icon={Trash2} onClick={() => { onDelete(draft.id); onClose() }}>
              Remove
            </Button>
          )}
          <PreviewNote>This visit only.</PreviewNote>
          <span className="flex-1" />
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button variant="primary" disabled={!draft.title.trim()} onClick={() => { onSave(draft); onClose() }}>
            {isNew ? 'Add link' : 'Done'}
          </Button>
        </>
      }
    >
      <div className="grid gap-5 sm:grid-cols-[1fr_160px]">
        <div className="space-y-4">
          <Field label="Name">
            <input
              className="field"
              value={draft.title}
              autoFocus
              placeholder="e.g. Quizlet"
              onChange={(e) => {
                const title = e.target.value
                const guess = !iconTouched ? guessIcon(title) : null
                set({ title, ...(guess ? { icon: guess } : {}) })
              }}
            />
          </Field>
          <Field label="URL" hint={draft.status === 'coming-soon' ? 'Placeholder tile, no link yet.' : 'Opens in a new tab.'}>
            <input className="field font-mono text-[12.5px]" value={draft.url ?? ''} placeholder="https://" onChange={(e) => set({ url: e.target.value })} />
          </Field>
          <Field label="Category">
            <Segmented label="Category" value={draft.category} onChange={(category) => set({ category })} options={CATEGORIES.map((c) => ({ value: c, label: c }))} />
          </Field>
          <div className="flex items-center justify-between rounded-inner border border-line px-3 py-2.5">
            <span className="flex items-center gap-2 text-[13px]">
              <Star className="size-4 text-muted" /> Pin to Home favorites
            </span>
            <Switch checked={draft.favorite} onChange={(favorite) => set({ favorite })} label="Favorite" />
          </div>
          <div>
            <p className="mb-2 text-[12px] font-medium text-muted">Logo</p>
            <LogoPicker
              value={draft.icon}
              scale={draft.iconScale}
              onChange={(icon) => { setIconTouched(true); set({ icon }) }}
              onScale={(iconScale) => set({ iconScale })}
            />
          </div>
        </div>
        <div className="order-first sm:order-none">
          <p className="mb-2 text-[12px] font-medium text-muted">Preview</p>
          <div className="flex flex-col items-center gap-2 rounded-card border border-line bg-bg py-6">
            <BrandIcon icon={draft.icon} scale={draft.iconScale} size={28} />
            <span className="text-[12.5px] font-medium">{draft.title || 'Untitled'}</span>
            <span className="text-[11px] text-faint">{draft.category}</span>
          </div>
        </div>
      </div>
    </Modal>
  )
}
