import { Link } from 'react-router-dom'
import { ArrowRight, Check, ShieldAlert } from 'lucide-react'
import { Reveal } from './Reveal'
import { Button } from '@/components/ui/button'
import { CHANTIERS, REPERES_PRIX, OFFRE_LANCEMENT, lienChantier, type ChantierId } from '@/data/catalogue'
import { domaineBySlug } from '@/data/domaines'

export function ChantierCard({ id, compact = false }: { id: ChantierId; compact?: boolean }) {
  const chantier = CHANTIERS.find((x) => x.id === id)
  if (!chantier) return null
  return (
    <Reveal className="flex">
      <article id={compact ? undefined : `chantier-${chantier.id}`} className="card survol-carte flex w-full flex-col p-6 md:p-7">
        <h3 className="font-display text-[28px] font-semibold leading-tight">{chantier.nom}</h3>
        <p className="mt-3 text-[16px] leading-relaxed text-muted">{chantier.promesse}</p>
        {compact ? (
          <>
            <p className="mt-5 text-[15px] leading-relaxed">{chantier.gain}</p>
            {chantier.vigilance && (
              <p className="mt-4 flex gap-2 text-[14px] leading-relaxed text-muted">
                <ShieldAlert className="mt-0.5 size-4 shrink-0 text-bordeaux" strokeWidth={1.25} aria-hidden />
                {chantier.vigilance}
              </p>
            )}
            <Link
              to={`/offres#chantier-${chantier.id}`}
              className="group mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-bordeaux"
            >
              Découvrir ce chantier <ArrowRight className="fleche size-4" strokeWidth={1.5} aria-hidden />
            </Link>
          </>
        ) : (
          <>
            <h4 className="mt-6 font-semibold">Concrètement</h4>
            <ul className="mt-3 space-y-2.5 text-[15px] leading-relaxed text-muted">
              {chantier.concretement.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <Check className="mt-1 size-4 shrink-0 text-bordeaux" strokeWidth={1.5} aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <h4 className="mt-6 font-semibold">Ce que vous y gagnez</h4>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{chantier.gain}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {chantier.domaines.length ? (
                chantier.domaines.map((d) => (
                  <span className="chip" key={d}>
                    {domaineBySlug(d)?.nom ?? d}
                  </span>
                ))
              ) : (
                <span className="chip">Tous les domaines</span>
              )}
            </div>
            {chantier.vigilance && (
              <p className="mt-5 flex gap-2 border-t border-line pt-4 text-[14px] leading-relaxed text-muted">
                <ShieldAlert className="mt-0.5 size-4 shrink-0 text-bordeaux" strokeWidth={1.25} aria-hidden />
                {chantier.vigilance}
              </p>
            )}
            <Link to={lienChantier(chantier.id)} className="group mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-bordeaux">
              Demander une étude <ArrowRight className="fleche size-4" strokeWidth={1.5} aria-hidden />
            </Link>
          </>
        )}
      </article>
    </Reveal>
  )
}

/** colonnes : 3 en grand écran par défaut ; 1 pour un emplacement étroit (résultat du test). */
export function ChantiersGrid({ ids, compact = false, colonnes = 3 }: { ids?: ChantierId[]; compact?: boolean; colonnes?: 1 | 3 }) {
  const chantiers = ids
    ? ids.map((id) => CHANTIERS.find((c) => c.id === id)).filter((c): c is (typeof CHANTIERS)[number] => Boolean(c))
    : CHANTIERS
  return (
    <div className={colonnes === 1 ? 'grid gap-4' : 'grid gap-5 md:grid-cols-2 lg:grid-cols-3'}>
      {chantiers.map((c) => (
        <ChantierCard key={c.id} id={c.id} compact={compact} />
      ))}
    </div>
  )
}

export function ReperesPrix({ compact = false }: { compact?: boolean }) {
  if (compact)
    return (
      <p className="text-[15px] leading-relaxed text-muted">
        Repères : {REPERES_PRIX.miseEnPlace.valeur} par chantier · {REPERES_PRIX.accompagnement.valeur} d’accompagnement mensuel.
      </p>
    )
  return (
    <div>
      <div className="grid gap-5 md:grid-cols-2">
        {[REPERES_PRIX.miseEnPlace, REPERES_PRIX.accompagnement].map((x) => (
          <div className="border-t border-bordeaux pt-5" key={x.libelle}>
            <p className="text-[15px] font-semibold text-muted">{x.libelle}</p>
            <p className="mt-2 font-display text-[30px] font-semibold leading-tight md:text-[36px]">{x.valeur}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{x.detail}</p>
            {x === REPERES_PRIX.accompagnement && (
              <ul className="mt-4 space-y-2 text-[15px] leading-relaxed">
                {REPERES_PRIX.inclusAccompagnement.map((item) => (
                  <li key={item} className="flex gap-2">
                    <Check className="mt-1 size-4 shrink-0 text-bordeaux" strokeWidth={1.5} aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm leading-relaxed text-muted">{REPERES_PRIX.mention}</p>
    </div>
  )
}

export function BandeauLancement() {
  return (
    <div className="flex flex-col gap-5 border-y border-bordeaux bg-papier p-6 md:flex-row md:items-center md:justify-between md:p-8">
      <div>
        <p className="eyebrow">{OFFRE_LANCEMENT.titre}</p>
        <h3 className="mt-2 font-display text-2xl font-semibold">{OFFRE_LANCEMENT.texte}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">En contrepartie : {OFFRE_LANCEMENT.contrepartie}.</p>
      </div>
      <Button asChild size="lg">
        <Link to={lienChantier(OFFRE_LANCEMENT.id)}>
          Demander une étude <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden />
        </Link>
      </Button>
    </div>
  )
}
