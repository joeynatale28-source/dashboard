import { useState } from 'react'
import { Check } from 'lucide-react'
import { usePreview } from '../../state/PreviewState'
import { classes } from '../../data/classes'
import { Button, Field, Modal, PreviewNote, Segmented } from '../ui/primitives'

/**
 * Manual quick-add. Holds form values in local state; "Add" drops the item
 * into this visit's in-memory list so it shows on School. Nothing is saved.
 */
export function QuickAddModal() {
  const { quickAddOpen: open, setQuickAddOpen, addAssignment } = usePreview()
  const [title, setTitle] = useState('')
  const [classId, setClassId] = useState('alg')
  const [date, setDate] = useState('2027-01-05')
  const [time, setTime] = useState('23:59')
  const [kind, setKind] = useState<'homework' | 'test'>('homework')
  const [notes, setNotes] = useState('')
  const [added, setAdded] = useState(false)

  const close = () => {
    setQuickAddOpen(false)
    setAdded(false)
  }

  const submit = () => {
    if (!title.trim()) return
    addAssignment({
      id: `manual-${title}-${date}`,
      classId,
      title: kind === 'test' ? `Test: ${title.trim()}` : title.trim(),
      due: `${date}T${time}:00`,
      source: 'Manual',
      submission: 'Unknown',
      completed: false,
      notes: notes || undefined,
    })
    setAdded(true)
    setTitle('')
    setNotes('')
  }

  return (
    <Modal
      open={open}
      onClose={close}
      title="Quick add"
      footer={
        <>
          <PreviewNote>Shows on School for this visit only.</PreviewNote>
          <span className="flex-1" />
          <Button variant="ghost" onClick={close}>Close</Button>
          <Button variant="primary" onClick={submit} disabled={!title.trim()} icon={added && !title ? Check : undefined}>
            {added && !title ? 'Added' : 'Add'}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <Segmented
          label="Type"
          value={kind}
          onChange={setKind}
          options={[
            { value: 'homework', label: 'Homework' },
            { value: 'test', label: 'Test or quiz' },
          ]}
        />
        <Field label="What is it?">
          <input
            className="field"
            value={title}
            onChange={(e) => { setTitle(e.target.value); setAdded(false) }}
            placeholder="e.g. Finish bridge sketch side view"
            autoFocus
            onKeyDown={(e) => e.key === 'Enter' && submit()}
          />
        </Field>
        <Field label="Class">
          <select className="field" value={classId} onChange={(e) => setClassId(e.target.value)}>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Due date">
            <input type="date" className="field" value={date} onChange={(e) => setDate(e.target.value)} />
          </Field>
          <Field label="Time">
            <input type="time" className="field" value={time} onChange={(e) => setTime(e.target.value)} />
          </Field>
        </div>
        <Field label="Notes" hint="Optional">
          <textarea className="field min-h-16 resize-y" value={notes} onChange={(e) => setNotes(e.target.value)} />
        </Field>
      </div>
    </Modal>
  )
}
