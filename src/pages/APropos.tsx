import { Eye, Gauge, Hand } from 'lucide-react'
import { Sceau } from '@/components/site/Sceau'
import { FinalCta, FounderPhoto, PageHero, SectionTitle, fondateurPret } from '@/components/site/blocks'
import { SITE } from '@/lib/site'
import { Reveal } from '@/components/site/Reveal'

const VALEURS = [
  { Icon: Eye, t: 'Un cadre lisible', d: 'Le périmètre, le prix et les règles de fonctionnement sont définis avant la mise en service.' },
  {
    Icon: Gauge,
    t: 'Du temps rendu au cabinet',
    d: 'Les automatisations ciblent les tâches administratives répétitives pour laisser plus de place au travail juridique.',
  },
  {
    Icon: Hand,
    t: 'Vous gardez la main',
    d: 'L’avocat valide les règles et les messages. Les envois s’arrêtent lorsque la situation du dossier le demande.',
  },
]
export default function APropos() {
  return (
    <>
      <PageHero
        eyebrow="À propos de Maison Clerc"
        title="Un clerc numérique"
        accent="pour votre cabinet."
        subtitle="Maison Clerc accompagne exclusivement les cabinets d’avocats dans l’automatisation de leur travail administratif."
      />
      <section className="section section-bordeaux" aria-labelledby="t-nom">
        <div className="container grid items-center gap-10 md:grid-cols-2">
          <Reveal>
            <p className="eyebrow">L’origine du nom</p>
            <h2 id="t-nom" className="mt-4">
              Le clerc, <span className="accent">assistant de l’avocat.</span>
            </h2>
            <div className="lead mt-5 space-y-4">
              <p>Le clerc assistait l’avocat dans le suivi des dossiers et les tâches qui entourent le travail juridique.</p>
              <p>
                Maison Clerc reprend cette idée : un soutien discret au cabinet, qui prend en charge les relances, les pièces et le suivi
                administratif selon les règles définies par l’avocat.
              </p>
              <p>
                Le nom dit aussi notre exigence : connaître les usages d’un cabinet et respecter la place centrale de l’avocat dans chaque
                dossier.
              </p>
            </div>
          </Reveal>
          <div className="flex justify-center text-bordeaux-soft">
            <Sceau monogramme="fill-ivoire" className="w-full max-w-[360px]" />
          </div>
        </div>
      </section>
      {fondateurPret() && (
        <section className="section section-light" aria-labelledby="t-fondateur">
          <div className="container grid items-center gap-8 md:grid-cols-[300px_1fr] md:gap-14">
            <Reveal>
              <FounderPhoto className="mx-auto max-w-[300px]" />
            </Reveal>
            <Reveal>
              <p className="eyebrow">À propos</p>
              <h2 id="t-fondateur" className="mt-3">
                Le fondateur
              </h2>
              <p className="lead mt-4">{SITE.fondateur.texte}</p>
            </Reveal>
          </div>
        </section>
      )}
      <section className="section section-alt" aria-labelledby="t-valeurs">
        <div className="container">
          <SectionTitle id="t-valeurs" eyebrow="Notre manière de travailler" title="Trois engagements" accent="pour le cabinet." />
          <ul className="grid gap-5 md:grid-cols-3">
            {VALEURS.map(({ Icon, t, d }, i) => (
              <Reveal as="li" key={t} delay={i * 60} className="border-t border-line pt-5 md:pt-6">
                <Icon className="size-5 text-bordeaux" strokeWidth={1.25} aria-hidden />
                <h3 className="mt-5">{t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <FinalCta
        title="Faisons connaissance"
        accent="en 30 minutes."
        text="Un premier échange pour comprendre le fonctionnement de votre cabinet."
      />
    </>
  )
}
