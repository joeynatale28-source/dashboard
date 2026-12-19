import { Compass } from 'lucide-react'
import { Page } from '../components/layout/AppShell'
import { EmptyState, LinkButton } from '../components/ui/primitives'

export default function NotFoundPage() {
  return (
    <Page>
      <EmptyState
        icon={Compass}
        title="Nothing here"
        body="That page doesn’t exist. Try Home, or press ⌘K to search."
        action={<LinkButton to="/">Go home</LinkButton>}
      />
    </Page>
  )
}
