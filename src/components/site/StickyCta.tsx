import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const CACHE = 'maison-clerc-cta-ferme'
const PAGES_SANS = ['/contact', '/test']

export function StickyCta() {
  const { pathname } = useLocation()
  const [ferme, setFerme] = useState(true)
  const [scrolle, setScrolle] = useState(false)
  const [piedVisible, setPiedVisible] = useState(false)

  useEffect(() => {
    setFerme(sessionStorage.getItem(CACHE) === '1')
    const onScroll = () => setScrolle(window.scrollY > window.innerHeight * 0.7)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const pied = document.querySelector('footer')
    const io = pied ? new IntersectionObserver(([e]) => setPiedVisible(e.isIntersecting)) : null
    if (pied && io) io.observe(pied)
    return () => {
      window.removeEventListener('scroll', onScroll)
      io?.disconnect()
    }
  }, [])

  if (ferme || PAGES_SANS.some((p) => pathname.startsWith(p))) return null
  const visible = scrolle && !piedVisible
  const fermer = () => {
    sessionStorage.setItem(CACHE, '1')
    setFerme(true)
  }
  return (
    <div
      role="complementary"
      aria-label="Réserver un échange"
      inert={!visible}
      className={cn(
        // Verre dépoli façon iOS : fond ivoire translucide, flou et saturation de ce qui passe dessous, liseré clair, angles en pilule.
        // Sans prise en charge de backdrop-filter, le fond reste presque opaque pour garder le texte lisible.
        'on-light sticky bottom-3 z-30 mx-3 flex max-w-2xl items-center gap-2 rounded-full border border-white/60 bg-ivoire/90 p-1.5 pl-5 text-encre shadow-lift ring-1 ring-encre/5 backdrop-blur-xl backdrop-saturate-150 transition-[opacity,transform] duration-300 supports-[backdrop-filter]:bg-ivoire/70 sm:fixed sm:inset-x-0 sm:bottom-4 sm:mx-auto sm:gap-3',
        'mb-[env(safe-area-inset-bottom)]',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
      )}
    >
      <p className="hidden flex-1 text-sm leading-snug text-encre sm:block">30 minutes pour faire le point sur votre cabinet.</p>
      <Link
        to="/contact"
        className="group inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-bordeaux px-5 text-sm font-semibold text-ivoire transition-colors duration-200 hover:bg-bordeaux-deep sm:flex-none"
      >
        Réserver 30 min <ArrowRight className="fleche size-4" strokeWidth={1.5} aria-hidden />
      </Link>
      <Link
        to="/test"
        className="hidden whitespace-nowrap px-1 text-sm font-medium text-bordeaux underline-offset-4 transition-colors duration-200 hover:underline md:inline"
      >
        Le test en 2 minutes
      </Link>
      <button
        type="button"
        onClick={fermer}
        className="grid size-11 shrink-0 place-items-center rounded-full text-encre/70 transition-colors duration-200 hover:bg-encre/10 hover:text-encre"
        aria-label="Fermer ce bandeau"
      >
        <X className="size-4" strokeWidth={1.5} aria-hidden />
      </button>
    </div>
  )
}
