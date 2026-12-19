import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import { Empty, Page } from '../components/ui/ui'

export default function NotFoundPage() {
  return (
    <Page>
      <Empty icon={Compass} title="Page not found" body="That address isn’t part of the dashboard." action={<Link to="/" className="btn">Go home</Link>} />
    </Page>
  )
}
