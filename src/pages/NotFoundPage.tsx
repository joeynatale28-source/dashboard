import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import { Page } from '../components/layout/AppShell'
import { Button, EmptyState } from '../components/ui/primitives'

export default function NotFoundPage() {
  return (
    <Page>
      <EmptyState
        icon={Compass}
        title="Nothing here"
        body="That page doesn’t exist. Try Home, or press ⌘K to search."
        action={<Link to="/"><Button>Go home</Button></Link>}
      />
    </Page>
  )
}
