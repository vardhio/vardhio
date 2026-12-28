import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/plus-jakarta-sans/wght.css'
import './index.css'
import { App, normalisePath } from './App'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App path={normalisePath(window.location.pathname)} />
  </StrictMode>
)
// Production pages arrive pre-rendered; the dev server sends an empty root.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
