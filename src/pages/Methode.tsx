import { ClipboardList, FileCheck2, FlaskConical, LineChart, ShieldCheck, Repeat2, OctagonX, Siren, ScrollText } from 'lucide-react'
import { BookButton, FinalCta, PageHero, SectionTitle } from '@/components/site/blocks'
import { Reveal } from '@/components/site/Reveal'

const STEPS = [
  {
    Icon: ClipboardList,
    title: 'Appel de 30 minutes',
    meta: 'Faire connaissance',
    text: 'Vous nous décrivez le fonctionnement du cabinet et ce qui vous prend du temps. Nous vérifions ensemble si Maison Clerc peut vous aider.',
    points: ['Vos outils actuels', 'Les tâches administratives répétitives', 'Les priorités du cabinet'],
  },
  {
    Icon: FileCheck2,
    title: 'Étude offerte',
    meta: '1 h 30',
    text: 'Nous cartographions les tâches, les informations nécessaires et les règles à respecter.',
    points: ['Le périmètre utile', 'Les points de vigilance', 'Les automatisations prioritaires'],
  },
  {
    Icon: FlaskConical,
    title: 'Proposition puis mise en service',
    meta: 'Proposition sous 48 h · mise en service en 2 semaines',
    text: 'Vous recevez une proposition chiffrée. Les messages sont rédigés avec vous et validés avant leur usage. Une semaine de test précède tout envoi aux clients.',
    points: ['Périmètre et prix précis', 'Messages validés par le cabinet', 'Test avant mise en production'],
  },
  {
    Icon: LineChart,
    title: 'Suivi mensuel',
    meta: 'Après la mise en service',
    text: 'Nous suivons le fonctionnement, ajustons les règles validées et faisons le point sur les tâches automatisées.',
    points: ['Un point régulier', 'Journal des envois', 'Alerte en cas de panne'],
  },
]
const GARDE_FOUS = [
  { Icon: ShieldCheck, t: 'Règles validées', d: 'Rien ne part en dehors des règles et des textes validés par le cabinet.' },
  { Icon: Repeat2, t: 'Aucun envoi en double', d: 'Le même message n’est jamais envoyé deux fois.' },
  { Icon: OctagonX, t: 'Arrêt automatique', d: 'Les envois s’arrêtent dès le paiement, la signature ou la réception des pièces.' },
  { Icon: Siren, t: 'Alerte en cas de panne', d: 'Le cabinet est alerté si une automatisation rencontre un incident.' },
  { Icon: ScrollText, t: 'Journal des envois', d: 'Les envois sont consignés afin de pouvoir les consulter.' },
]
export default function Methode() {
  return (
    <>
      <PageHero
        eyebrow="La méthode · quatre étapes"
        title="Une mise en place"
        accent="maîtrisée."
        subtitle="Un cadre précis, des textes validés par l’avocat et une semaine de test avant le moindre envoi."
      >
        <BookButton />
      </PageHero>
      <section className="section section-light" aria-label="Les quatre étapes">
        <div className="container">
          <ol className="space-y-5">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.title} className="grid gap-6 border-t border-line py-6 md:grid-cols-[64px_1fr_1fr] md:gap-8 md:py-9">
                <span className="numero">{['I.', 'II.', 'III.', 'IV.'][i]}</span>
                <div>
                  <p className="flex items-center gap-2 text-sm font-medium text-bordeaux">
                    <s.Icon className="size-4" strokeWidth={1.25} aria-hidden />
                    {s.meta}
                  </p>
                  <h2 className="mt-2 text-2xl md:text-3xl">{s.title}</h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{s.text}</p>
                </div>
                <ul className="space-y-2 self-center border-t border-line pt-5 text-[15px] leading-relaxed md:border-l md:border-t-0 md:pl-8 md:pt-0">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 bg-bordeaux" />
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <section className="section section-bordeaux" aria-labelledby="t-gf">
        <div className="container">
          <SectionTitle
            id="t-gf"
            eyebrow="Le contrôle reste au cabinet"
            title="Des garde-fous"
            accent="à chaque étape."
            intro="Automatiser ne signifie pas laisser partir des messages sans contrôle."
          />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GARDE_FOUS.map(({ Icon, t, d }, i) => (
              <Reveal as="li" key={t} delay={(i % 3) * 50} className="flex">
                {/* Survol sur l'élément interne : .reveal impose sa propre transformation. */}
                <div className="card survol-carte w-full p-6">
                  <Icon className="size-5 text-bordeaux" strokeWidth={1.25} aria-hidden />
                  <h3 className="mt-4">{t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{d}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container grid gap-8 md:grid-cols-2">
          <div>
            <SectionTitle eyebrow="Confidentialité" title="Le secret professionnel" accent="au cœur du cadre." />
          </div>
          <ul className="divide-y divide-line border-y border-line">
            {[
              'Automatisations hébergées dans l’Union européenne, en France lorsque c’est possible.',
              'Contrat de sous-traitance RGPD (article 28) signé avec chaque cabinet.',
              'Engagement de confidentialité couvrant le secret professionnel.',
              'Aucune IA sur le contenu des dossiers.',
            ].map((x, i) => (
              <li key={x} className="flex gap-4 py-4">
                <span className="numero">{['I.', 'II.', 'III.', 'IV.'][i]}</span>
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCta title="Commençons par un échange" accent="de 30 minutes." text="Nous regardons ensemble les priorités de votre cabinet." />
    </>
  )
}
