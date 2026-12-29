import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
// Polices hébergées dans le projet (aucun appel à Google Fonts)
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-500.css'
import '@fontsource/inter/latin-600.css'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource/cormorant-garamond/latin-600.css'
import './index.css'
import App from './App'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)
// Page pré-rendue au build : on hydrate le HTML existant. Sinon (développement, aperçu) : rendu complet.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
