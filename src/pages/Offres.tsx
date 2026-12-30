import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { CheckList, FaqList, FinalCta, MethodSteps, PageHero, SectionTitle, type Faq } from '@/components/site/blocks'
import { BandeauLancement, ChantiersGrid, ReperesPrix } from '@/components/site/Chantiers'
import { Reveal } from '@/components/site/Reveal'
import { REPONSE_PRIX, DEMARCHE } from '@/data/catalogue'

const ENGAGEMENTS = [
  'Automatisations hébergées dans l’Union européenne, en France lorsque c’est possible.',
  'Contrat de sous-traitance RGPD (article 28) signé avec chaque cabinet.',
  'Engagement de confidentialité couvrant le secret professionnel.',
  'Aucune IA sur le contenu des dossiers.',
]
const FAQ: Faq[] = [
  { q: 'Combien coûte Maison Clerc ?', a: REPONSE_PRIX },
  {
    q: 'Peut-on commencer par un seul chantier ?',
    a: 'Oui. La proposition peut porter sur un seul chantier, puis être complétée selon vos priorités.',
  },
  {
    q: 'Qui reste responsable des décisions ?',
    a: 'Les décisions sur les conflits d’intérêts, la vigilance anti-blanchiment et les échéances restent à l’avocat.',
  },
  {
    q: 'Que se passe-t-il après la mise en place ?',
    a: 'L’accompagnement mensuel comprend l’hébergement, la supervision, les corrections et évolutions, ainsi qu’un point chaque mois.',
  },
  { q: 'Avez-vous accès au RPVA ?', a: 'Non. Maison Clerc n’accède pas au RPVA et ne calcule aucun délai de procédure.' },
]
export default function Offres() {
  return (
    <>
      <PageHero
        eyebrow="Offres · sur mesure"
        title="Sur mesure,"
        accent="sur devis."
        subtitle="Des chantiers combinés selon les priorités de votre cabinet. L’étude est offerte et la proposition chiffrée vous parvient sous 48 h."
      >
        <Link to="/test" className="group inline-flex items-center gap-2 font-semibold text-bordeaux">
          Faire le test en 2 minutes <ArrowRight className="fleche size-4" aria-hidden />
        </Link>
      </PageHero>
      <section className="section section-light" aria-labelledby="t-demarche">
        <div className="container">
          <SectionTitle id="t-demarche" eyebrow="La démarche" title="Quatre temps," accent="un cadre précis." />
          <MethodSteps steps={DEMARCHE} />
        </div>
      </section>
      <section className="section section-alt" aria-labelledby="t-chantiers">
        <div className="container">
          <SectionTitle id="t-chantiers" eyebrow="À combiner selon vos besoins" title="Les neuf" accent="chantiers." />
          <ChantiersGrid />
        </div>
      </section>
      <section className="section section-light" aria-labelledby="t-prix">
        <div className="container">
          <SectionTitle id="t-prix" eyebrow="Repères de prix" title="Le prix ferme est" accent="défini sur devis." />
          <ReperesPrix />
        </div>
      </section>
      <section className="section section-alt" aria-labelledby="t-lancement">
        <div className="container">
          <SectionTitle id="t-lancement" eyebrow="Offre de lancement" title="Trois cabinets" accent="pilotes." />
          <BandeauLancement />
        </div>
      </section>
      <section className="section section-dark" aria-labelledby="t-engagements">
        <div className="container grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <Reveal>
            <h2 id="t-engagements">
              Confidentialité et <span className="accent">garanties.</span>
            </h2>
          </Reveal>
          <Reveal>
            <CheckList dark className="grid gap-x-8 gap-y-4 space-y-0 md:grid-cols-2" items={ENGAGEMENTS} />
            <p className="mt-6 text-[15px] leading-relaxed text-muted-dark">
              Les conflits d’intérêts, l’analyse anti-blanchiment et les échéances restent sous la responsabilité de l’avocat. Aucun calcul
              automatique de délai de procédure, aucun accès au RPVA.
            </p>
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
