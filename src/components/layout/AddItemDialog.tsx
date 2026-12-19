import { useState } from 'react'
import { useStore } from '../../state/store'
import { addDays } from '../../lib/dates'
import { TODAY } from '../../data/today'
import { Dialog } from '../ui/ui'

/** One short form. Adds to this visit's list only. */
export function AddItemDialog() {
  const { addOpen, setAddOpen, addItem, prefs } = useStore()
  const [title, setTitle] = useState('')
  const [classId, setClassId] = useState('alg')
  const [date, setDate] = useState(addDays(TODAY, 1))
  const close = () => setAddOpen(false)
  const submit = () => {
    if (!title.trim()) return
    addItem({ id: `m-${Date.now()}`, classId, title: title.trim(), due: `${date}T23:59`, source: 'Manual', submission: null, done: false })
    setTitle('')
    close()
  }
  return (
    <Dialog
      open={addOpen}
      onClose={close}
      title="Add item"
      width={460}
      footer={
        <>
          <button className="btn" onClick={close}>Cancel</button>
          <button className="btn primary" onClick={submit} disabled={!title.trim()}>Add</button>
        </>
      }
    >
      <div className="space-y-4">
        <label className="block">
          <span className="t-label mb-1.5 block">What’s due</span>
          <input className="inp" autoFocus value={title} onChange={(e) => setTitle(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && submit()} placeholder="Finish the bridge sketch" />
        </label>
        <label className="block">
          <span className="t-label mb-1.5 block">Class</span>
          <select className="inp" value={classId} onChange={(e) => setClassId(e.target.value)}>
            {prefs.classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="t-label mb-1.5 block">Due</span>
          <input type="date" className="inp" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
      </div>
    </Dialog>
  )
}
