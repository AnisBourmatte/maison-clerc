import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, FileClock, FileText, MessageSquareText, Wallet } from 'lucide-react'
import { BookButton, ExampleTag, FaqList, FinalCta, MethodSteps, SectionTitle, type Faq } from '@/components/site/blocks'
import { FormulesGrid } from '@/components/site/Formules'
import { Reveal } from '@/components/site/Reveal'
import { Button } from '@/components/ui/button'
import { DOMAINES } from '@/data/domaines'
import { REPONSE_PRIX } from '@/data/catalogue'
import { CALC_DEFAULTS, computeCalc } from '@/lib/calc'
import { formatEur } from '@/lib/utils'

const AUTOMATISATIONS = [
  {
    Icon: Wallet,
    title: 'Provisions et honoraires',
    text: 'Relances après échéance, puis alerte au cabinet si le règlement n’est pas intervenu.',
  },
  { Icon: FileText, title: 'Pièces manquantes', text: 'Demandes et rappels suivis jusqu’à réception des pièces attendues.' },
  { Icon: FileClock, title: 'Conventions d’honoraires', text: 'Envoi et relance jusqu’à signature.' },
  {
    Icon: MessageSquareText,
    title: 'Accueil des nouvelles demandes',
    text: 'Première réponse, proposition de rendez-vous et rappels, selon les règles définies.',
  },
]
const GARANTIES = [
  'Automatisations hébergées dans l’Union européenne, en France lorsque c’est possible.',
  'Contrat de sous-traitance RGPD (article 28) signé avec chaque cabinet.',
  'Engagement de confidentialité couvrant le secret professionnel.',
  'Aucune IA sur le contenu des dossiers.',
]
const FAQ: Faq[] = [
  { q: 'Combien coûte Maison Clerc ?', a: REPONSE_PRIX },
  {
    q: 'Dois-je changer mes outils ?',
    a: 'Non. La mise en place s’appuie sur les outils déjà utilisés par le cabinet, lorsque leur fonctionnement le permet.',
  },
  {
    q: 'Les messages partent-ils automatiquement sans validation ?',
    a: 'Non. Les règles et les textes sont validés par l’avocat. Les messages partent au nom de l’avocat, depuis son adresse.',
  },
  {
    q: 'Que se passe-t-il si le client répond ou règle ?',
    a: 'Les relances s’arrêtent automatiquement à la réception des pièces, à la signature ou au paiement.',
  },
  { q: 'L’intelligence artificielle lit-elle les dossiers ?', a: 'Non. Aucune IA n’est utilisée sur le contenu des dossiers.' },
  {
    q: 'En combien de temps est-ce en place ?',
    a: 'La mise en service prend deux semaines, dont une semaine de test avant tout envoi aux clients.',
  },
]
const FRISE = [
  { date: 'Jour 0', texte: 'Demande de provision', etat: 'À traiter' },
  { date: 'J+1', texte: 'Première relance', etat: 'Message validé' },
  { date: 'J+15', texte: 'Nouvelle relance', etat: 'Toujours en attente' },
  { date: 'Réglée', texte: 'Paiement reçu', etat: 'Relances arrêtées' },
]
function CalculateurExpress() {
  const [avocats, setAvocats] = useState(CALC_DEFAULTS.avocats)
  const [heuresAdmin, setHeuresAdmin] = useState(CALC_DEFAULTS.heuresAdmin)
  const [taux, setTaux] = useState(CALC_DEFAULTS.taux)
  const resultat = computeCalc({ ...CALC_DEFAULTS, avocats, heuresAdmin, taux })
  return (
    <div className="card grid gap-8 p-6 md:grid-cols-[1fr_1fr] md:p-9">
      <div>
        <label className="block text-sm font-medium" htmlFor="calc-avocats">
          Avocats concernés
        </label>
        <input
          id="calc-avocats"
          type="number"
          min="1"
          max="20"
          value={avocats}
          onChange={(e) => setAvocats(Number(e.target.value))}
          className="mt-2 w-full border border-line bg-ivoire px-3 py-2"
        />
        <label className="mt-5 block text-sm font-medium" htmlFor="calc-heures">
          Heures administratives par avocat et par semaine
        </label>
        <input
          id="calc-heures"
          type="number"
          min="0"
          max="80"
          value={heuresAdmin}
          onChange={(e) => setHeuresAdmin(Number(e.target.value))}
          className="mt-2 w-full border border-line bg-ivoire px-3 py-2"
        />
        <label className="mt-5 block text-sm font-medium" htmlFor="calc-taux">
          Taux horaire HT (€)
        </label>
        <input
          id="calc-taux"
          type="number"
          min="0"
          max="2000"
          step="10"
          value={taux}
          onChange={(e) => setTaux(Number(e.target.value))}
          className="mt-2 w-full border border-line bg-ivoire px-3 py-2"
        />
      </div>
      <div className="flex flex-col justify-center border-t border-line pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
        <p className="eyebrow">Estimation indicative</p>
        <p className="mt-4 font-display text-4xl text-bordeaux">{formatEur(resultat.valeurMois)}</p>
        <p className="mt-2 leading-relaxed text-muted">de temps facturable perdu chaque mois, selon vos estimations.</p>
        <p className="mt-4 text-sm text-muted">
          Cette estimation ne mesure pas un gain garanti. Elle aide à mettre en perspective le temps administratif du cabinet.
        </p>
        <Button asChild variant="outline" className="mt-6 self-start">
          <Link to="/calculateur">
            Affiner le calcul <ArrowRight className="size-4" strokeWidth={1.5} />
          </Link>
        </Button>
      </div>
    </div>
  )
}
export default function Home() {
  return (
    <>
      <section className="section section-light border-b border-line">
        <div className="container grid items-end gap-10 lg:grid-cols-[1.4fr_0.6fr]">
          <div>
            <p className="eyebrow">Maison Clerc · Automatisation pour cabinets d’avocats</p>
            <h1 className="mt-5 max-w-4xl">
              Vos dossiers avancent.<span className="block accent">Même pendant l’audience.</span>
            </h1>
            <p className="lead mt-6 max-w-3xl">
              Maison Clerc automatise, sur mesure, le travail administratif des cabinets d’avocats : provisions et honoraires relancés,
              pièces réclamées, conventions envoyées, premières demandes traitées. En service en 2 semaines, sans changer vos outils.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <BookButton />
              <Button asChild size="lg" variant="outline">
                <Link to="/offres">Découvrir les offres</Link>
              </Button>
            </div>
          </div>
          <ul className="hidden divide-y divide-line border-l border-line pl-7 lg:block">
            {[
              { n: 'I.', t: 'Étude offerte', d: 'Une heure et demie pour repérer ce qui prend du temps au cabinet.' },
              { n: 'II.', t: 'En service en 2 semaines', d: 'Dont une semaine de test avant tout envoi à vos clients.' },
              { n: 'III.', t: 'Secret professionnel', d: 'Aucune IA sur le contenu des dossiers, hébergement dans l’Union européenne.' },
            ].map((x) => (
              <li key={x.n} className="py-5 first:pt-0 last:pb-0">
                <p className="numero">{x.n}</p>
                <p className="mt-2 font-display text-2xl">{x.t}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{x.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section section-alt" aria-labelledby="t-constat">
        <div className="container">
          <SectionTitle
            id="t-constat"
            eyebrow="Le constat au cabinet"
            title="Le temps administratif"
            accent="n’est pas facturé."
            intro="Entre deux audiences, le suivi des dossiers ne s’interrompt pas. Il s’ajoute au temps consacré au droit et aux clients."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { n: 'I.', t: 'Temps non facturé', d: 'Les relances et le suivi prennent des heures sur la semaine de l’avocat.' },
              {
                n: 'II.',
                t: 'Provisions en retard',
                d: 'Quand le règlement se fait attendre, la trésorerie du cabinet en ressent les effets.',
              },
              {
                n: 'III.',
                t: 'Pièces qui bloquent les dossiers',
                d: 'Une pièce manquante retarde la préparation et mobilise l’équipe pour la réclamer.',
              },
            ].map((x) => (
              <Reveal key={x.n} className="border-t border-line pt-5">
                <span className="numero">{x.n}</span>
                <h3 className="mt-4">{x.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{x.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-light" aria-labelledby="t-automatiser">
        <div className="container">
          <SectionTitle
            id="t-automatiser"
            eyebrow="Ce que Maison Clerc automatise"
            title="Les suivis administratifs"
            accent="qui font avancer le dossier."
          />
          <div className="grid gap-x-8 md:grid-cols-2">
            {AUTOMATISATIONS.map(({ Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 50} className="flex gap-4 border-t border-line py-6">
                <Icon className="mt-1 size-5 shrink-0 text-bordeaux" strokeWidth={1.25} aria-hidden />
                <div>
                  <h3>{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-alt" aria-labelledby="t-frise">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <SectionTitle id="t-frise" eyebrow="Un exemple de suivi" title="Une provision" accent="demandée lundi." />
            </div>
            <ExampleTag />
          </div>
          <ol className="mt-8 grid gap-0 border-y border-line md:grid-cols-4">
            {FRISE.map((x, i) => (
              <li key={x.date} className="relative border-b border-line p-5 last:border-0 md:border-b-0 md:border-r md:last:border-r-0">
                <span className="step-dot mb-4 grid size-8 place-items-center rounded-full border border-bordeaux bg-ivoire font-display text-sm text-bordeaux">
                  {i + 1}
                </span>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bordeaux">{x.date}</p>
                <h3 className="mt-2 text-lg">{x.texte}</h3>
                <p className="mt-2 text-sm text-muted">{x.etat}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-muted">
            Exemple de séquence : les règles et le calendrier sont définis et validés avec le cabinet.
          </p>
        </div>
      </section>
      <section className="section section-light" aria-labelledby="t-offres">
        <div className="container">
          <SectionTitle id="t-offres" eyebrow="Des formules claires" title="La bonne mesure" accent="pour votre cabinet." />
          <FormulesGrid />
          <div className="mt-8 text-center">
            <Link className="text-sm font-semibold text-bordeaux underline-offset-4 hover:underline" to="/offres">
              Comparer les trois formules <ArrowRight className="inline size-4" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section section-alt" aria-labelledby="t-domaines">
        <div className="container">
          <SectionTitle id="t-domaines" eyebrow="Domaines de pratique" title="Une organisation adaptée" accent="à votre exercice." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DOMAINES.map((d, i) => (
              <Link key={d.slug} to={`/domaines/${d.slug}`} className="card group p-5 transition-colors hover:border-bordeaux">
                <span className="numero">{['I.', 'II.', 'III.', 'IV.', 'V.', 'VI.'][i]}</span>
                <h3 className="mt-4">{d.nom}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d.carte}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-bordeaux">
                  Découvrir <ArrowRight className="size-4" strokeWidth={1.5} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-light" aria-labelledby="t-calcul">
        <div className="container">
          <SectionTitle
            id="t-calcul"
            eyebrow="Calcul express"
            title="Combien de temps"
            accent="reste non facturé ?"
            intro="Une estimation à partir de vos propres chiffres, pas une promesse de résultat."
          />
          <CalculateurExpress />
        </div>
      </section>
      <section className="section section-alt" aria-labelledby="t-methode">
        <div className="container">
          <SectionTitle id="t-methode" eyebrow="La méthode" title="Quatre étapes," accent="un cadre clair." />
          <MethodSteps />
        </div>
      </section>
      <section className="section section-light" aria-labelledby="t-garanties">
        <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Confidentialité et garanties</p>
            <h2 id="t-garanties" className="mt-4">
              Le secret professionnel <span className="accent">est respecté.</span>
            </h2>
            <p className="mt-4 text-muted">Le cabinet garde la maîtrise des règles, des messages et des envois.</p>
          </div>
          <div>
            <ul className="divide-y divide-line border-y border-line">
              {GARANTIES.map((x, i) => (
                <li key={x} className="flex gap-4 py-4">
                  <span className="numero">{['I.', 'II.', 'III.', 'IV.'][i]}</span>
                  <span>{x}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-semibold">Les garde-fous au quotidien</p>
            <ul className="mt-3 grid gap-3 text-sm text-muted sm:grid-cols-2">
              {[
                'Rien ne part hors des règles validées.',
                'Jamais deux fois le même envoi.',
                'Arrêt automatique au paiement, à la signature ou à la réception.',
                'Alerte en cas de panne et journal des envois.',
                'Une semaine de test avant tout envoi.',
              ].map((x) => (
                <li key={x} className="flex gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-bordeaux" strokeWidth={1.5} />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="section section-alt" aria-labelledby="t-lancement">
        <div className="container">
          <div className="card grid gap-8 p-7 md:grid-cols-[1fr_auto] md:items-center md:p-10">
            <div>
              <p className="eyebrow">Offre de lancement · 3 places</p>
              <h2 id="t-lancement" className="mt-4">
                La mise en service Cabinet à <span className="accent">690 € HT.</span>
              </h2>
              <p className="mt-4 max-w-2xl text-muted">
                Au lieu de 1 490 € HT, en échange d’un retour d’expérience chiffré au bout de 3 mois.
              </p>
            </div>
            <Button asChild size="lg">
              <Link to="/contact?formule=cabinet">
                Parler de l’offre <ArrowRight className="size-4" strokeWidth={1.5} />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="section section-light" aria-labelledby="t-faq">
        <div className="container grid gap-8 lg:grid-cols-[1fr_1.6fr]">
          <h2 id="t-faq">
            Questions <span className="accent">fréquentes.</span>
          </h2>
          <FaqList items={FAQ} />
        </div>
      </section>
      <FinalCta
        title="Vos dossiers avancent."
        accent="Même pendant l’audience."
        text="Parlons des tâches administratives que votre cabinet pourrait confier à Maison Clerc."
      />
    </>
  )
}
