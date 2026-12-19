import { Link } from 'react-router-dom'
import { Page } from '../components/ui'

export default function NotFoundPage() {
  return (
    <Page>
      <h1 className="h1">Page not found</h1>
      <p className="lede">That address isn’t part of the dashboard.</p>
      <Link to="/" className="btn primary" style={{ marginTop: 24 }}>Go to Today</Link>
    </Page>
  )
}
