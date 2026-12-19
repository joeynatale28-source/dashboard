import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import { App } from './App'
import { PreviewStateProvider } from './state/PreviewState'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <PreviewStateProvider>
        <App />
      </PreviewStateProvider>
    </BrowserRouter>
  </StrictMode>,
)
