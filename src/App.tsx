import { BrowserRouter, MemoryRouter } from 'react-router-dom'
import { AppRoutes } from './AppRoutes'

// Aperçu (VITE_PREVIEW=1) : navigation en mémoire, pour un affichage dans un cadre sans serveur.
const Router = import.meta.env.VITE_PREVIEW ? MemoryRouter : BrowserRouter
const basename = import.meta.env.VITE_PREVIEW ? undefined : import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

export default function App() {
  return (
    <Router basename={basename}>
      <AppRoutes />
    </Router>
  )
}
