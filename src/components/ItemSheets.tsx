import { Link } from 'react-router-dom'
import type { Homework, Test } from '../types'
import { classOf, room } from '../data/classes'
import { quizzes } from '../data/quizzes'
import { TODAY } from '../data/today'
import { date, timeOf } from '../lib/dates'
import { Sheet } from './Sheet'
import { Fact } from './ui'

export function HomeworkSheet({ item, done, onClose }: { item: Homework | null; done: boolean; onClose: () => void }) {
  if (!item) return null
  const c = classOf(item.classId)
  return (
    <Sheet open onClose={onClose} title={item.title}>
      {item.notes && <p className="prose" style={{ marginTop: 12 }}>{item.notes}</p>}
      <div className="facts">
        <Fact k="Class" v={c.name} />
        <Fact k="Teacher" v={`${c.teacher}, ${room(c.room)}`} />
        <Fact k="Due" v={`${date(item.due, TODAY)}, ${timeOf(item.due)}`} />
        <Fact k="Status" v={done ? 'Done' : item.status} />
      </div>
    </Sheet>
  )
}

export function TestSheet({ test, onClose }: { test: Test | null; onClose: () => void }) {
  if (!test) return null
  const c = classOf(test.classId)
  const quiz = quizzes.find((q) => q.id === test.quizId)
  return (
    <Sheet
      open
      onClose={onClose}
      title={test.title}
      actions={quiz && <Link to={`/study/${quiz.id}`} className="btn primary">Practice</Link>}
    >
      <div className="facts">
        <Fact k="Class" v={c.name} />
        <Fact k="When" v={`${date(test.date, TODAY)}, ${timeOf(test.date)}`} />
        <Fact k="Room" v={room(c.room)} />
        {quiz && <Fact k="Covers" v={quiz.topics.join(', ')} />}
      </div>
    </Sheet>
  )
}
