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
        'on-dark sticky bottom-0 z-30 mx-auto flex max-w-xl items-center gap-2 border border-white/10 bg-noir p-2 pl-4 text-ivoire shadow-lift transition-[opacity,transform] duration-300 sm:fixed sm:inset-x-3 sm:bottom-3 sm:gap-3',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
      )}
    >
      <p className="hidden flex-1 text-sm leading-snug text-muted-dark sm:block">30 minutes pour faire le point sur votre cabinet.</p>
      <Link
        to="/contact"
        className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 bg-ivoire px-4 text-sm font-semibold text-noir transition-colors duration-200 hover:bg-creme sm:flex-none"
      >
        Réserver 30 min <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden />
      </Link>
      <Link
        to="/test"
        className="hidden whitespace-nowrap px-1 text-sm font-medium text-bordeaux-soft underline-offset-4 transition-colors duration-200 hover:text-ivoire hover:underline md:inline"
      >
        Le test en 2 minutes
      </Link>
      <button
        type="button"
        onClick={fermer}
        className="grid size-11 shrink-0 place-items-center text-muted-dark transition-colors duration-200 hover:bg-white/10 hover:text-ivoire"
        aria-label="Fermer ce bandeau"
      >
        <X className="size-4" strokeWidth={1.5} aria-hidden />
      </button>
    </div>
  )
}
