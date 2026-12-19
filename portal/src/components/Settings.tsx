import { useRef, useState } from 'react'
import { Check, User } from 'lucide-react'
import { Modal } from './Overlay'
import { Switch } from './Switch'
import type { Settings } from '../types'

export function SettingsModal({ settings, onChange, onClose }: { settings: Settings; onChange: (s: Settings) => void; onClose: () => void }) {
  const [photo, setPhoto] = useState<string | null>(null)
  const file = useRef<HTMLInputElement>(null)
  const set = (p: Partial<Settings>) => onChange({ ...settings, ...p })
  const theme = (id: Settings['theme'], label: string, hint: string) => (
    <button className="row-btn tx !py-2.5" data-selected={settings.theme === id} onClick={() => set({ theme: id })} role="radio" aria-checked={settings.theme === id}>
      <span className="flex-1"><span className="block text-[15px] font-medium">{label}</span><span className="block text-[13px] text-ink-2">{hint}</span></span>
      {settings.theme === id && <Check size={18} strokeWidth={2} className="text-accent" aria-hidden />}
    </button>
  )
  return (
    <Modal onClose={onClose} label="Settings" width={440}>
      <div className="flex flex-col gap-7 p-6">
        <h2 className="m-0 text-[20px] font-[650]">Settings</h2>
        <div className="flex items-center gap-4">
          <div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-full bg-fill text-ink-2">
            {photo ? <img src={photo} alt="" className="h-full w-full object-cover" /> : <User size={24} strokeWidth={1.5} aria-hidden />}
          </div>
          <div className="min-w-0 flex-1">
            <input className="input" aria-label="Name" value={settings.name} onChange={e => set({ name: e.target.value })} />
            <button className="text-btn tx mt-1.5" onClick={() => file.current?.click()}>Change photo</button>
            <input ref={file} type="file" accept="image/*" hidden onChange={e => { const f = e.target.files?.[0]; if (f) setPhoto(URL.createObjectURL(f)) }} />
          </div>
        </div>
        <div>
          <h3 className="m-0 mb-1 text-[15px] font-semibold">Theme</h3>
          <div role="radiogroup" aria-label="Theme" className="-mx-1">
            {theme('dark', 'Dark', 'The default')}
            {theme('light', 'Light', 'Daylight preview')}
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between text-[15px]">Blue accent<Switch on={settings.accent} onChange={v => set({ accent: v })} label="Blue accent" /></div>
          <div className="flex items-center justify-between text-[15px]">Reduce motion<Switch on={settings.reducedMotion} onChange={v => set({ reducedMotion: v })} label="Reduce motion" /></div>
        </div>
      </div>
    </Modal>
  )
}
