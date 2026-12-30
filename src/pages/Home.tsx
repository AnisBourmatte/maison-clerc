import { Link } from 'react-router-dom'
import { ArrowRight, Check, FileClock, FileText, MessageSquareText, Wallet } from 'lucide-react'
import { BookButton, ExampleTag, FaqList, FinalCta, MethodSteps, SectionTitle, type Faq } from '@/components/site/blocks'
import { FormulesGrid } from '@/components/site/Formules'
import { Reveal } from '@/components/site/Reveal'
import { Sceau } from '@/components/site/Sceau'
import { Button } from '@/components/ui/button'
import { DOMAINES } from '@/data/domaines'
import { REPONSE_PRIX } from '@/data/catalogue'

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
export default function Home() {
  return (
    <>
      {/* Héro : prolonge l'en-tête bordeaux ; le sceau tient lieu d'image, sans photographie. */}
      <section className="section-bordeaux on-dark">
        <div className="container grid items-center gap-14 py-20 md:py-28 lg:grid-cols-[1.3fr_0.7fr] lg:gap-20">
          <div>
            <p className="eyebrow">Maison Clerc · Automatisation pour cabinets d’avocats</p>
            <h1 className="mt-6 max-w-4xl text-ivoire">
              Vos dossiers avancent.<span className="block accent">Même pendant l’audience.</span>
            </h1>
            <p className="lead mt-7 max-w-2xl">
              Maison Clerc automatise, sur mesure, le travail administratif des cabinets d’avocats : provisions et honoraires relancés,
              pièces réclamées, conventions envoyées, premières demandes traitées. En service en 2 semaines, sans changer vos outils.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <BookButton variant="white" />
              <Button asChild size="lg" variant="outline-dark">
                <Link to="/offres">Découvrir les offres</Link>
              </Button>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[260px] text-bordeaux-soft sm:max-w-[320px] lg:max-w-[400px]">
            <Sceau monogramme="fill-ivoire" />
          </div>
        </div>
        <div className="border-t border-white/15">
          <ul className="container grid gap-8 py-10 sm:grid-cols-3 md:py-12">
            {[
              { n: 'I.', t: 'Étude offerte', d: 'Une heure et demie pour repérer ce qui prend du temps au cabinet.' },
              { n: 'II.', t: 'En service en 2 semaines', d: 'Dont une semaine de test avant tout envoi à vos clients.' },
              { n: 'III.', t: 'Secret professionnel', d: 'Aucune IA sur le contenu des dossiers, hébergement dans l’Union européenne.' },
            ].map((x) => (
              <li key={x.n} className="flex gap-5">
                <p className="numero shrink-0">{x.n}</p>
                <div>
                  <p className="font-display text-xl text-ivoire">{x.t}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted">{x.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section section-light" aria-labelledby="t-constat">
        <div className="container">
          <SectionTitle
            id="t-constat"
            eyebrow="Le constat au cabinet"
            title="Le temps administratif"
            accent="n’est pas facturé."
            intro="Entre deux audiences, le suivi des dossiers ne s’interrompt pas. Il s’ajoute au temps consacré au droit et aux clients."
          />
          <div className="grid gap-8 md:grid-cols-3">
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
              <Reveal key={x.n} className="border-t border-line pt-6">
                <span className="numero text-4xl md:text-5xl">{x.n}</span>
                <h3 className="mt-4">{x.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{x.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-alt" aria-labelledby="t-automatiser">
        <div className="container">
          <SectionTitle
            id="t-automatiser"
            eyebrow="Ce que Maison Clerc prend en charge"
            title="Les suivis administratifs"
            accent="qui font avancer le dossier."
          />
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div className="grid gap-x-8 md:grid-cols-2 lg:grid-cols-1">
              {AUTOMATISATIONS.map(({ Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 50} className="flex gap-4 border-t border-line py-5">
                  <Icon className="mt-1 size-5 shrink-0 text-bordeaux" strokeWidth={1.25} aria-hidden />
                  <div>
                    <h3>{title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            {/* Survol sur l'élément interne : .reveal impose sa propre transformation et annulerait l'élévation. */}
            <Reveal>
              <div className="survol-carte border border-line bg-papier p-5 shadow-soft md:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow">Un exemple de suivi</p>
                    <h3 className="mt-4 font-display text-3xl font-medium">Une provision demandée lundi.</h3>
                  </div>
                  <ExampleTag />
                </div>
                <ol className="relative mt-7 space-y-0 border-l border-line pl-6">
                  {FRISE.map((x, i) => (
                    <li key={x.date} className="relative pb-6 last:pb-0">
                      <span
                        className="absolute -left-[31px] top-1 grid size-3 place-items-center rounded-full border border-bordeaux bg-papier"
                        aria-hidden
                      />
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bordeaux">{x.date}</p>
                      <p className="mt-1 font-display text-xl">{x.texte}</p>
                      <p className={`mt-1 text-[15px] leading-relaxed ${i === FRISE.length - 1 ? 'text-signe' : 'text-muted'}`}>{x.etat}</p>
                    </li>
                  ))}
                </ol>
                <p className="mt-6 border-t border-line pt-4 text-sm leading-relaxed text-muted">
                  Exemple de séquence : les règles et le calendrier sont définis et validés avec le cabinet.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="section section-light" aria-labelledby="t-offres">
        <div className="container">
          <SectionTitle id="t-offres" eyebrow="Des formules claires" title="La bonne mesure" accent="pour votre cabinet." />
          <FormulesGrid />
          <div className="mt-8 text-center">
            <Link className="group text-sm font-semibold text-bordeaux underline-offset-4 hover:underline" to="/offres">
              Comparer les trois formules <ArrowRight className="fleche inline size-4" strokeWidth={1.5} aria-hidden />
            </Link>
          </div>
        </div>
      </section>
      <section className="section section-dark" aria-labelledby="t-domaines">
        <div className="container">
          <SectionTitle id="t-domaines" eyebrow="Domaines de pratique" title="Une organisation adaptée" accent="à votre exercice." dark />
          <ol className="border-y border-white/15">
            {DOMAINES.map((d, i) => (
              <li key={d.slug} className="border-b border-white/15 last:border-b-0">
                <Link
                  to={`/domaines/${d.slug}`}
                  className="group flex min-h-20 items-center gap-5 px-3 py-4 transition-colors duration-200 hover:bg-bordeaux/20 sm:gap-8 sm:px-5"
                >
                  <span className="numero w-12 shrink-0 text-3xl">{['I.', 'II.', 'III.', 'IV.', 'V.', 'VI.'][i]}</span>
                  <span className="grid flex-1 gap-1 md:grid-cols-[minmax(12rem,0.8fr)_1.2fr] md:items-center md:gap-8">
                    <span className="font-display text-2xl font-semibold text-ivoire">{d.nom}</span>
                    <span className="text-[15px] leading-relaxed text-muted-dark">{d.carte}</span>
                  </span>
                  <ArrowRight
                    className="size-5 shrink-0 text-bordeaux-soft transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section section-light" aria-labelledby="t-methode">
        <div className="container">
          <SectionTitle id="t-methode" eyebrow="La méthode" title="Quatre étapes," accent="un cadre clair." />
          <MethodSteps />
        </div>
      </section>
      <section className="section section-alt" aria-labelledby="t-garanties">
        <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Confidentialité et garanties</p>
            <h2 id="t-garanties" className="mt-4">
              Le secret professionnel <span className="accent">est respecté.</span>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              Le cabinet garde la maîtrise des règles, des messages et des envois.
            </p>
          </div>
          <div>
            <ul className="divide-y divide-line border-y border-line">
              {GARANTIES.map((x, i) => (
                <li key={x} className="flex gap-4 py-4">
                  <span className="numero">{['I.', 'II.', 'III.', 'IV.'][i]}</span>
                  <span className="text-[15px] leading-relaxed">{x}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-semibold">Les garde-fous au quotidien</p>
            <ul className="mt-3 grid gap-3 text-[15px] leading-relaxed text-muted sm:grid-cols-2">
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
      <section className="section section-light" aria-labelledby="t-lancement">
        <div className="container">
          <div className="relative mx-auto max-w-5xl">
            <div className="absolute inset-3 translate-x-3 translate-y-3 border border-bordeaux" aria-hidden />
            <div className="survol-carte relative border border-line bg-papier px-6 py-10 md:px-12 md:py-14">
              <p className="eyebrow">Offre de lancement · 3 places</p>
              <h2 id="t-lancement" className="mt-4">
                La mise en service Cabinet à <span className="accent">690 € HT.</span>
              </h2>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
                Au lieu de 1 490 € HT, en échange d’un retour d’expérience chiffré au bout de 3 mois.
              </p>
              <Button asChild size="lg" variant="primary" className="mt-7">
                <Link to="/contact?formule=cabinet">
                  Parler de l’offre <ArrowRight className="size-4" strokeWidth={1.5} />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-alt" aria-labelledby="t-faq">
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
