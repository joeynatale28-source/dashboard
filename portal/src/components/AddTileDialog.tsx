import { useState } from 'react'
import { Modal } from './Overlay'
import { Switch } from './Switch'
import { AppIcon, pickerIcons } from './Icon'
import { isValidUrl, normalizeUrl } from '../lib/links'
import type { IconName, TileConfig } from '../types'

export function IconPicker({ value, onChange }: { value: IconName; onChange: (n: IconName) => void }) {
  return (
    <div className="grid grid-cols-5 gap-1 sm:grid-cols-10" role="radiogroup" aria-label="Icon">
      {pickerIcons.map(n => (
        <button key={n} type="button" role="radio" aria-checked={value === n} aria-label={n} onClick={() => onChange(n)}
          className={`tx press grid h-10 place-items-center rounded-xl ${value === n ? 'bg-fill-s text-accent' : 'text-ink-2 hover:bg-fill-h hover:text-ink'}`}>
          <AppIcon name={n} size={20} />
        </button>
      ))}
    </div>
  )
}

export function AddTileDialog({ onClose, onAdd }: { onClose: () => void; onAdd: (t: TileConfig) => void }) {
  const [name, setName] = useState(''); const [url, setUrl] = useState(''); const [icon, setIcon] = useState<IconName>('globe'); const [preview, setPreview] = useState(false)
  const ok = name.trim().length > 0 && isValidUrl(url)
  const submit = () => {
    if (!ok) return
    onAdd({ id: `custom-${Date.now().toString(36)}`, kind: 'custom', name: name.trim(), appName: name.trim(), href: normalizeUrl(url), icon, pinned: false, previewOn: preview })
    onClose()
  }
  return (
    <Modal onClose={onClose} label="Add tile" width={440} z={80}>
      <form className="flex flex-col gap-5 p-6" onSubmit={e => { e.preventDefault(); submit() }}>
        <h2 className="m-0 text-[20px] font-[650]">Add tile</h2>
        <label className="flex flex-col gap-1.5 text-[13px] text-ink-2">Name<input className="input" value={name} onChange={e => setName(e.target.value)} autoFocus placeholder="Recipes" /></label>
        <label className="flex flex-col gap-1.5 text-[13px] text-ink-2">Address<input className="input" value={url} onChange={e => setUrl(e.target.value)} placeholder="recipes.joeynatale.com" inputMode="url" /></label>
        <div className="flex flex-col gap-1.5 text-[13px] text-ink-2">Icon<IconPicker value={icon} onChange={setIcon} /></div>
        <div className="flex items-center justify-between text-[15px]">Wide tile<Switch on={preview} onChange={setPreview} label="Wide tile" /></div>
        <div className="flex items-center justify-end gap-3">
          <button type="button" className="text-btn tx" onClick={onClose}>Cancel</button>
          <button type="submit" className="pill tx" disabled={!ok}>Add tile</button>
        </div>
      </form>
    </Modal>
  )
}
