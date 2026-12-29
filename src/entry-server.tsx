// Rendu serveur utilisé au build (scripts/seo.mjs) : chaque route est pré-rendue en HTML statique.
import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router'
import { AppRoutes, type Pages } from './AppRoutes'
// Pages importées d'avance : le HTML contient directement le texte de chaque page.
import Home from '@/pages/Home'
import Offres from '@/pages/Offres'
import Calculateur from '@/pages/Calculateur'
import Test from '@/pages/Test'
import Domaine from '@/pages/Domaine'
import Methode from '@/pages/Methode'
import APropos from '@/pages/APropos'
import Contact from '@/pages/Contact'
import { MentionsLegales, Confidentialite, Cgv } from '@/pages/Legal'
import NotFound from '@/pages/NotFound'

const PAGES: Pages = { Home, Offres, Calculateur, Test, Domaine, Methode, APropos, Contact, MentionsLegales, Confidentialite, Cgv, NotFound }

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')

export async function render(url: string): Promise<string> {
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter basename={BASE} location={BASE + url}>
        <AppRoutes pages={PAGES} />
      </StaticRouter>
    </StrictMode>,
    // Pas de découpage progressif : le contenu reste à sa place dans le HTML (lisible sans JavaScript)
    { progressiveChunkSize: Number.POSITIVE_INFINITY },
  )
  return new Response(prelude).text()
}

// Données lues par scripts/seo.mjs (catalogue des formules pour les données structurées)
export { FORMULES, OFFRE_LANCEMENT } from '@/data/catalogue'
