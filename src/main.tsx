import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { initGa4 } from './lib/ga4'
import { initPostHog } from './lib/posthog'

initGa4()
initPostHog()

const rootEl = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

if (rootEl.dataset.prerendered === 'true') {
  hydrateRoot(rootEl, app)
} else {
  createRoot(rootEl).render(app)
}
