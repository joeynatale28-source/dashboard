import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import './styles.css'
import App from './App'
import { UIProvider } from './state/ui'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <UIProvider>
        <App />
      </UIProvider>
    </HashRouter>
  </StrictMode>,
)
