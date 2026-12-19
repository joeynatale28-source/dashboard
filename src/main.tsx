import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import './index.css'
import { App } from './App'
import { PreviewStateProvider } from './state/PreviewState'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* Hash routing (/#/school) so refresh and deep links work on any static host with no server rewrites. */}
    <HashRouter>
      <PreviewStateProvider>
        <App />
      </PreviewStateProvider>
    </HashRouter>
  </StrictMode>,
)
