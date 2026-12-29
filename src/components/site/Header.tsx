import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import * as Dialog from '@radix-ui/react-dialog'
import { ChevronDown, Menu, X } from 'lucide-react'
import { Logo } from './Logo'
import { Button } from '@/components/ui/button'
import { DOMAINES } from '@/data/domaines'
import { cn } from '@/lib/utils'

const NAV = [
  { to: '/offres', label: 'Offres' },
  { to: '/methode', label: 'Méthode' },
  { to: '/calculateur', label: 'Calculateur' },
  { to: '/a-propos', label: 'À propos' },
]
const linkCls = ({ isActive }: { isActive: boolean }) =>
  cn('px-2 py-2 text-sm transition-colors hover:text-bordeaux', isActive ? 'text-bordeaux' : 'text-encre')

function DomainesMenu() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  return (
    <div className="relative">
      <button
        type="button"
        className={cn(
          'inline-flex items-center gap-1 px-2 py-2 text-sm hover:text-bordeaux',
          pathname.startsWith('/domaines/') && 'text-bordeaux',
        )}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setOpen(false)
        }}
      >
        Domaines de pratique{' '}
        <ChevronDown className={cn('size-4 transition-transform', open && 'rotate-180')} strokeWidth={1.5} aria-hidden />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 mt-2 w-72 border border-line bg-papier p-2 shadow-soft">
          {DOMAINES.map((d) => (
            <Link
              key={d.slug}
              onClick={() => setOpen(false)}
              className="block px-3 py-2.5 text-sm hover:bg-creme"
              to={`/domaines/${d.slug}`}
            >
              {d.nom}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

function MobileMenu() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  const item = 'block border-b border-line px-2 py-3 text-lg text-encre hover:text-bordeaux'
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button type="button" className="grid size-11 place-items-center border border-line" aria-label="Ouvrir le menu">
          <Menu className="size-5" strokeWidth={1.5} />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-encre/30" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 w-[min(90vw,420px)] overflow-y-auto bg-ivoire p-6 shadow-lift">
          <div className="flex items-center justify-between">
            <Logo tone="light" />
            <Dialog.Close asChild>
              <button className="grid size-10 place-items-center border border-line" aria-label="Fermer le menu">
                <X className="size-5" strokeWidth={1.5} />
              </button>
            </Dialog.Close>
          </div>
          <Dialog.Title className="sr-only">Navigation</Dialog.Title>
          <nav className="mt-8">
            {NAV.slice(0, 1).map((n) => (
              <NavLink key={n.to} className={item} to={n.to}>
                {n.label}
              </NavLink>
            ))}
            <p className="pb-2 pt-5 text-xs font-semibold uppercase tracking-[0.18em] text-bordeaux">Domaines de pratique</p>
            {DOMAINES.map((d) => (
              <Link className={item} key={d.slug} to={`/domaines/${d.slug}`}>
                {d.nom}
              </Link>
            ))}
            {NAV.slice(1).map((n) => (
              <NavLink key={n.to} className={item} to={n.to}>
                {n.label}
              </NavLink>
            ))}
          </nav>
          <Button asChild size="lg" className="mt-7 w-full">
            <Link to="/contact">Réserver 30 min</Link>
          </Button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ivoire/95 backdrop-blur-sm">
      <div className="container flex h-[76px] items-center justify-between gap-5">
        <Link to="/" aria-label="Maison Clerc, accueil">
          <Logo tone="light" />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigation principale">
          <NavLink className={linkCls} to="/offres">
            Offres
          </NavLink>
          <DomainesMenu />
          {NAV.slice(1).map((n) => (
            <NavLink key={n.to} className={linkCls} to={n.to}>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <Button asChild className="hidden lg:inline-flex">
          <Link to="/contact">Réserver 30 min</Link>
        </Button>
        <div className="lg:hidden">
          <MobileMenu />
        </div>
      </div>
    </header>
  )
}
