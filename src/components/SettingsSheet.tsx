import { Check } from 'lucide-react'
import { useUI } from '../state/ui'
import { Sheet } from './Sheet'

/** Small on purpose: name, theme, and a note about the accent. Changes apply right away. */
export function SettingsSheet() {
  const { settingsOpen, setSettingsOpen, name, setName, theme, setTheme } = useUI()
  const close = () => setSettingsOpen(false)
  return (
    <Sheet
      open={settingsOpen}
      onClose={close}
      title="Settings"
      width={420}
      actions={<button className="btn primary" onClick={close}>Done</button>}
    >
      <label className="field" style={{ marginTop: 24 }}>
        <span>Name</span>
        <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <div className="field" role="radiogroup" aria-label="Theme" style={{ marginTop: 24 }}>
        <span>Theme</span>
        {(['dark', 'light'] as const).map((t) => (
          <button key={t} role="radio" aria-checked={theme === t} className="choice" onClick={() => setTheme(t)}>
            {t === 'dark' ? 'Dark' : 'Light'}
            {theme === t && <Check size={18} className="svg" />}
          </button>
        ))}
      </div>
      <div className="field" style={{ marginTop: 24 }}>
        <span>Accent</span>
        <p className="sub">Blue, used only for links and the one most urgent thing on a page.</p>
      </div>
    </Sheet>
  )
}
