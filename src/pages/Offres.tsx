import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { CheckList, FaqList, FinalCta, MethodSteps, PageHero, SectionTitle, type Faq } from '@/components/site/blocks'
import { FormulesGrid } from '@/components/site/Formules'
import { Reveal } from '@/components/site/Reveal'
import { REPONSE_PRIX } from '@/data/catalogue'

const ETAPES = [
  { title: 'Appel de 30 minutes', text: 'Nous échangeons sur les priorités du cabinet.' },
  { title: 'Étude offerte · 1 h 30', text: 'Nous identifions les tâches à automatiser et les limites à respecter.' },
  { title: 'Proposition sous 48 h', text: 'Un périmètre et un prix précis, sans engagement.' },
  { title: 'Mise en service en 2 semaines', text: 'Une semaine de test précède tout envoi aux clients.' },
]
const ENGAGEMENTS = [
  'Automatisations hébergées dans l’Union européenne, en France lorsque c’est possible.',
  'Contrat de sous-traitance RGPD (article 28) signé avec chaque cabinet.',
  'Engagement de confidentialité couvrant le secret professionnel.',
  'Aucune IA sur le contenu des dossiers.',
]
const FAQ: Faq[] = [
  { q: 'Combien coûte Maison Clerc ?', a: REPONSE_PRIX },
  {
    q: 'Dois-je changer de logiciel ?',
    a: 'Non. La mise en place s’appuie sur les outils déjà utilisés par le cabinet, lorsque leur fonctionnement le permet.',
  },
  {
    q: 'Qui envoie les messages aux clients ?',
    a: 'Les messages partent au nom de l’avocat, depuis son adresse, avec des textes qu’il valide.',
  },
  {
    q: 'Les envois sont-ils contrôlés ?',
    a: 'Oui. Une semaine de test précède tout envoi. Les règles et les messages sont validés par le cabinet, les doublons sont évités et l’automatisation s’arrête à la réception, la signature ou au paiement.',
  },
  { q: 'Combien de temps dure l’engagement ?', a: 'Trois mois, puis l’abonnement est résiliable chaque mois.' },
]
export default function Offres() {
  return (
    <>
      <PageHero
        eyebrow="Offres · prix hors taxes"
        title="Des offres pensées"
        accent="pour votre cabinet."
        subtitle="Des formules pour automatiser les relances et le suivi administratif, sans changer vos outils."
      />
      <section className="section section-light" aria-label="Nos formules">
        <div className="container">
          <FormulesGrid titre="h2" />
          <Reveal className="mt-12 flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-center">
            <p className="text-lg font-semibold">Vous hésitez ?</p>
            <Link
              to="/test"
              className="group inline-flex items-center gap-1.5 py-1 text-lg font-semibold text-bordeaux underline-offset-4 hover:underline"
            >
              Faites le test en 2 minutes <ArrowRight className="fleche size-4" strokeWidth={1.5} aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>
      <section className="section section-alt" aria-labelledby="t-etapes">
        <div className="container">
          <SectionTitle id="t-etapes" eyebrow="La suite, en quatre temps" title="Une mise en place" accent="sans détour." />
          <MethodSteps steps={ETAPES} />
        </div>
      </section>
      <section className="section section-bordeaux" aria-labelledby="t-engagements">
        <div className="container grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <Reveal>
            <h2 id="t-engagements">
              Confidentialité et <span className="accent">garanties.</span>
            </h2>
          </Reveal>
          <Reveal>
            <CheckList className="grid gap-x-8 gap-y-4 space-y-0 md:grid-cols-2" items={ENGAGEMENTS} />
          </Reveal>
        </div>
      </section>
      <section className="section section-alt" aria-labelledby="t-faq-offres">
        <div className="container grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <Reveal>
            <h2 id="t-faq-offres">
              Questions <span className="accent">fréquentes.</span>
            </h2>
          </Reveal>
          <Reveal>
            <FaqList items={FAQ} />
          </Reveal>
        </div>
      </section>
      <FinalCta title="Voyons ce qui peut avancer" accent="dès maintenant." text="Un premier échange de 30 minutes, sans engagement." />
    </>
  )
}
