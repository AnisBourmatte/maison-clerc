import { Link } from 'react-router-dom'
import { Logo } from './Logo'
import { SITE, isSet } from '@/lib/site'
import { DOMAINES } from '@/data/domaines'

export function Footer() {
  const a = 'inline-block py-1 text-muted-dark transition-colors hover:text-ivoire'
  const h = 'eyebrow eyebrow-dark'
  return (
    <footer className="bg-noir text-ivoire">
      <div className="container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1.2fr] md:py-16">
        <div>
          <Logo tone="dark" variant="empile" className="h-14" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-dark">
            Le clerc numérique du cabinet : les dossiers avancent, même pendant l’audience.
          </p>
          <p className="mt-4 text-sm text-muted-dark">Saint-Maur-des-Fossés · Île-de-France · France en visio</p>
        </div>
        <nav aria-label="Pages">
          <h2 className={h}>Pages</h2>
          <ul className="mt-4 space-y-1 text-sm">
            <li>
              <Link className={a} to="/offres">
                Offres
              </Link>
            </li>
            <li>
              <Link className={a} to="/methode">
                Méthode
              </Link>
            </li>
            <li>
              <Link className={a} to="/calculateur">
                Calculateur
              </Link>
            </li>
            <li>
              <Link className={a} to="/a-propos">
                À propos
              </Link>
            </li>
            <li>
              <Link className={a} to="/contact">
                Contact
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="Domaines de pratique">
          <h2 className={h}>Domaines de pratique</h2>
          <ul className="mt-4 space-y-1 text-sm">
            {DOMAINES.map((d) => (
              <li key={d.slug}>
                <Link className={a} to={`/domaines/${d.slug}`}>
                  {d.nom}
                </Link>
              </li>
            ))}
          </ul>
          <h2 className={`${h} mt-7`}>Outils gratuits</h2>
          <ul className="mt-2 space-y-1 text-sm">
            <li>
              <Link className={a} to="/calculateur">
                Calculateur d’heures facturables
              </Link>
            </li>
            <li>
              <Link className={a} to="/test">
                Test en 2 minutes
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <h2 className={h}>Coordonnées</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {isSet(SITE.email) && (
              <li>
                <a className={a} href={`mailto:${SITE.email}`}>
                  {SITE.email}
                </a>
              </li>
            )}
            {isSet(SITE.phoneDisplay) && isSet(SITE.phoneHref) && (
              <li>
                <a className={a} href={SITE.phoneHref}>
                  {SITE.phoneDisplay}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-3 py-6 text-sm text-muted-dark md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Maison Clerc. Tous droits réservés.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li>
              <Link className={a} to="/mentions-legales">
                Mentions légales
              </Link>
            </li>
            <li>
              <Link className={a} to="/confidentialite">
                Confidentialité
              </Link>
            </li>
            <li>
              <Link className={a} to="/cgv">
                CGV
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
