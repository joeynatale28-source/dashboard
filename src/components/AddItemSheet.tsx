import { useState } from 'react'
import { classes } from '../data/classes'
import { addDays, at } from '../lib/dates'
import { TODAY } from '../data/today'
import { useUI } from '../state/ui'
import { Sheet } from './Sheet'

export function AddItemSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { addHomework } = useUI()
  const [title, setTitle] = useState('')
  const [classId, setClassId] = useState('alg')
  const [due, setDue] = useState(addDays(TODAY, 1))
  const ok = title.trim().length > 0
  const save = () => {
    if (!ok) return
    addHomework({ id: `added-${Date.now()}`, classId, title: title.trim(), due: at(due, '23:59'), status: 'Not submitted', done: false })
    setTitle('')
    onClose()
  }
  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="Add item"
      width={440}
      actions={
        <>
          <button className="btn ghost" onClick={onClose}>Cancel</button>
          <button className="btn primary" disabled={!ok} onClick={save}>Add</button>
        </>
      }
    >
      <label className="field" style={{ marginTop: 24 }}>
        <span>What’s due</span>
        <input className="input" autoFocus value={title} onChange={(e) => setTitle(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && save()} />
      </label>
      <label className="field">
        <span>Class</span>
        <select className="input" value={classId} onChange={(e) => setClassId(e.target.value)}>
          {classes.filter((c) => c.day).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </label>
      <label className="field">
        <span>Due</span>
        <input className="input" type="date" value={due} onChange={(e) => setDue(e.target.value)} />
      </label>
    </Sheet>
  )
}
