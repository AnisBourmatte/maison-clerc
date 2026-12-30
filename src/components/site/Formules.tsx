import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { Reveal } from './Reveal'
import { Button } from '@/components/ui/button'
import { FORMULES, OFFRE_LANCEMENT, type Formule } from '@/data/catalogue'
import { cn } from '@/lib/utils'

export const lienFormule = (id: string, metier?: string) => `/contact?formule=${id}${metier ? `&metier=${encodeURIComponent(metier)}` : ''}`

function FormuleCard({ f, delay, titre: Titre }: { f: Formule; delay: number; titre: 'h2' | 'h3' }) {
  return (
    <Reveal delay={delay} className="flex flex-col">
      <article
        aria-labelledby={`f-${f.id}`}
        className={cn(
          'survol-carte relative flex flex-1 flex-col border bg-papier p-6 md:p-7',
          // La carte conseillée est déjà surélevée : au survol, elle monte un peu plus au lieu de redescendre.
          f.conseille ? 'border-bordeaux shadow-lift lg:-translate-y-3 motion-safe:lg:hover:-translate-y-4' : 'border-line',
        )}
      >
        {f.conseille ? (
          <div className="-mx-6 -mt-6 flex min-h-[214px] flex-col bg-bordeaux-deep px-6 pb-6 pt-7 text-ivoire md:-mx-7 md:-mt-7 md:px-7">
            <span className="inline-flex border border-ivoire/25 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-bordeaux-soft">
              Conseillée
            </span>
            <Titre id={`f-${f.id}`} className="mt-4 text-[28px] leading-tight text-ivoire md:text-[32px]">
              {f.nom}
            </Titre>
            <p className="mt-2 text-base leading-snug text-muted-dark">{f.promesse}</p>
            <p className="mt-auto pt-6 font-display text-[32px] font-medium leading-none text-ivoire">{f.prix}</p>
            <p className="mt-2 text-sm text-muted-dark">{f.sousPrix}</p>
          </div>
        ) : (
          <div className="flex min-h-[187px] flex-col border-b border-line pb-6 pt-2">
            <Titre id={`f-${f.id}`} className="text-[28px] leading-tight md:text-[32px]">
              {f.nom}
            </Titre>
            <p className="mt-2 text-base leading-snug text-muted">{f.promesse}</p>
            <p className="mt-auto pt-6 font-display text-[32px] font-medium leading-none">{f.prix}</p>
            <p className="mt-2 text-sm text-muted">{f.sousPrix}</p>
          </div>
        )}
        <p className="mt-6 text-sm font-semibold">{f.titreListe}</p>
        <ul className="mt-3 space-y-3">
          {f.inclus.map((l) => (
            <li key={l.texte} className="flex gap-2.5 text-sm leading-relaxed">
              <Check className="mt-1 size-4 shrink-0 text-bordeaux" strokeWidth={1.5} aria-hidden />
              <span>
                {l.label && <strong>{l.label} : </strong>}
                {l.texte}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-8">
          <Button asChild size="lg" variant={f.conseille ? 'primary' : 'dark'} className="w-full">
            <Link to={lienFormule(f.id)}>
              {f.cta} <ArrowRight strokeWidth={1.5} aria-hidden />
            </Link>
          </Button>
        </div>
      </article>
    </Reveal>
  )
}

export function FormulesGrid({ titre = 'h3' }: { titre?: 'h2' | 'h3' }) {
  return (
    <>
      <div className="mb-7 border-y border-bordeaux py-3 text-[15px] leading-relaxed text-encre">
        Offre de lancement : mise en service à {OFFRE_LANCEMENT.miseEnService}, {OFFRE_LANCEMENT.places} places, en échange d’un retour
        d’expérience chiffré au bout de 3 mois.
      </div>
      <div className="grid gap-6 lg:grid-cols-3 lg:items-stretch lg:gap-5">
        {FORMULES.map((f, i) => (
          <FormuleCard key={f.id} f={f} delay={i * 80} titre={titre} />
        ))}
      </div>
    </>
  )
}
