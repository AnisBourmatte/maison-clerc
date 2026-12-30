import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { StickyCta } from './StickyCta'
import { Seo } from './Seo'
import { TooltipProvider } from '@/components/ui/tooltip'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView()
      return
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export function Layout() {
  // Clé sur le chemin : chaque changement de page rejoue l'animation d'entrée (.page-enter) ; une ancre (#…) ne la rejoue pas.
  const { pathname } = useLocation()
  return (
    <TooltipProvider delayDuration={150}>
      <a
        href="#contenu"
        className="sr-only z-50 border border-line bg-papier px-4 py-2 text-encre focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Aller au contenu
      </a>
      <Seo />
      <ScrollToTop />
      <Header />
      <main id="contenu" tabIndex={-1} className="outline-none">
        <Suspense fallback={<div className="min-h-[60vh] bg-ivoire" aria-busy="true" />}>
          <div key={pathname} className="page-enter">
            <Outlet />
          </div>
        </Suspense>
      </main>
      <Footer />
      <StickyCta />
    </TooltipProvider>
  )
}
