import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'
import { BookButton, PageHero } from '@/components/site/blocks'
import { lienFormule } from '@/components/site/Formules'

import { TestForm } from '@/components/site/forms'
import { Button } from '@/components/ui/button'
import { formuleById } from '@/data/catalogue'
import { BESOINS, QUESTIONS, deuxPremiers, formuleConseillee, scoresParBesoin, type BesoinId } from '@/data/diagnostic'
import { METIERS, domaineByMetier } from '@/data/domaines'
import { cn } from '@/lib/utils'

type Etape = { label: string; texte: string; reponses: readonly string[] }

/** Nom du besoin adapté au domaine choisi. */
const nomBesoin = (id: BesoinId, activite?: string) =>
  domaineByMetier(activite)?.test?.besoins?.[id] ?? BESOINS.find((b) => b.id === id)!.nom
/** Texte d'une question, avec le vocabulaire du métier choisi. */
const texteQuestion = (q: (typeof QUESTIONS)[number], activite?: string) => domaineByMetier(activite)?.test?.questions?.[q.id] ?? q.texte

/** Étape 0 : l'activité (non notée). Étapes 1 à 8 : les questions notées, formulées selon l'activité. */
const etapesPour = (activite?: string): Etape[] => [
  { label: 'Pour commencer', texte: 'Votre activité', reponses: METIERS },
  ...QUESTIONS.map((q) => ({ label: nomBesoin(q.besoin, activite), texte: texteQuestion(q, activite), reponses: q.reponses })),
]
const NB_ETAPES = QUESTIONS.length + 1

function Question({
  etapes,
  index,
  choisi,
  onChoix,
  onRetour,
}: {
  etapes: Etape[]
  index: number
  choisi?: number
  onChoix: (p: number) => void
  onRetour: () => void
}) {
  const q = etapes[index]
  const titre = useRef<HTMLHeadingElement>(null)
  // Déplace le focus sur la nouvelle question (lecteurs d'écran, clavier), sauf au tout premier affichage
  const premier = useRef(true)
  useEffect(() => {
    if (premier.current) {
      premier.current = false
      return
    }
    titre.current?.focus()
  }, [index])
  const total = etapes.length
  return (
    <div>
      <div className="flex items-center justify-between gap-4 text-[15px] text-muted">
        <span>
          Question {index + 1} sur {total}
        </span>
        <span className="eyebrow">{q.label}</span>
      </div>
      <div
        role="progressbar"
        aria-label="Progression du test"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={index}
        aria-valuetext={`Question ${index + 1} sur ${total}`}
        className="mt-3 h-1 overflow-hidden rounded-full bg-line"
      >
        <div
          className="h-full rounded-full bg-bordeaux transition-[width] duration-300"
          style={{ width: `${((index + 1) / total) * 100}%` }}
        />
      </div>

      <fieldset className="mt-8">
        <legend className="w-full">
          <h2 ref={titre} tabIndex={-1} className="text-[24px] leading-tight outline-none md:text-[32px]">
            {q.texte}
          </h2>
        </legend>
        <div className="mt-6 grid gap-3">
          {q.reponses.map((r, points) => (
            <button
              key={r}
              type="button"
              aria-pressed={choisi === points}
              onClick={() => onChoix(points)}
              className={cn(
                'flex min-h-[52px] w-full items-center justify-between gap-3 rounded-[2px] border bg-papier px-5 py-4 text-left text-[17px] font-medium transition-colors duration-200 hover:border-bordeaux hover:bg-bordeaux-pale focus-visible:outline-bordeaux',
                choisi === points ? 'border-bordeaux bg-bordeaux-pale text-bordeaux' : 'border-line',
              )}
            >
              {r}
              <span
                aria-hidden
                className={cn(
                  'grid size-6 shrink-0 place-items-center rounded-full border-2',
                  choisi === points ? 'border-bordeaux bg-bordeaux' : 'border-line',
                )}
              >
                {choisi === points && <span className="size-2 rounded-full bg-ivoire" />}
              </span>
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 min-h-11">
        {index > 0 && (
          <Button variant="ghost" onClick={onRetour} className="-ml-4">
            <ArrowLeft aria-hidden /> Question précédente
          </Button>
        )}
      </div>
    </div>
  )
}

function Resultat({ activite, reponses, onRecommencer }: { activite: string; reponses: number[]; onRecommencer: () => void }) {
  const domaine = domaineByMetier(activite)
  const scores = scoresParBesoin(reponses)
  const [b1, b2] = deuxPremiers(scores)
  // Certains domaines peuvent conseiller une formule particulière.
  const formuleId = domaine?.test?.formule ?? formuleConseillee(scores)
  const formule = formuleById(formuleId)
  const titre = useRef<HTMLHeadingElement>(null)
  useEffect(() => titre.current?.focus(), [])
  const details = Object.fromEntries(
    QUESTIONS.map((q, i) => [q.id, { question: texteQuestion(q, activite), reponse: q.reponses[reponses[i]], points: reponses[i] }]),
  )

  return (
    <div className="space-y-6">
      <h2 ref={titre} tabIndex={-1} className="text-[28px] leading-tight outline-none md:text-[36px]">
        Votre résultat
      </h2>

      <div className="overflow-hidden rounded-[2px] border border-line bg-papier shadow-soft">
        <div className="bg-bordeaux px-6 py-4 text-ivoire md:px-8">
          <p className="eyebrow eyebrow-dark">Votre résultat</p>
          <p className="mt-1 font-display text-3xl">La formule qui correspond à vos priorités</p>
        </div>
        <div className="relative bg-ivoire p-6 text-encre md:p-8">
          {formule ? (
            <>
              <p className="eyebrow eyebrow-dark">Formule conseillée</p>
              <p className="mt-2 font-display text-[36px] font-extrabold leading-none tracking-[-0.04em]">{formule.nom}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{formule.promesse}</p>
              <p className="mt-1 text-muted">
                {formule.prix} · {formule.sousPrix}
              </p>
              <p className="mt-5 text-[15px] leading-relaxed text-encre">
                Vos deux besoins principaux : <strong>{nomBesoin(b1.id, activite)}</strong> et <strong>{nomBesoin(b2.id, activite)}</strong>
                .
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button asChild>
                  <Link to={lienFormule(formule.id, activite)}>
                    {formule.cta} <ArrowRight aria-hidden />
                  </Link>
                </Button>
                {!domaine?.test?.formule && (
                  <Button asChild variant="outline-dark">
                    <Link to="/offres">Comparer les formules</Link>
                  </Button>
                )}
              </div>
            </>
          ) : (
            <>
              <p className="text-lg font-medium">
                Vous êtes déjà bien organisé. Un appel de 30 minutes peut quand même faire ressortir une piste.
              </p>
              <BookButton size="md" className="mt-5" />
            </>
          )}
        </div>
      </div>

      {domaine && (
        <Link
          to={`/domaines/${domaine.slug}`}
          className="card group flex items-center justify-between gap-4 p-5 transition-colors hover:border-bordeaux md:p-6"
        >
          <span>
            <span className="eyebrow">Votre domaine</span>
            <span className="mt-1 block font-display text-lg font-bold">Voir la page {domaine.nom}</span>
          </span>
          <ArrowRight className="size-5 shrink-0 text-bordeaux transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>
      )}

      <div className="card p-5 md:p-7">
        <h3>Recevoir mon résultat et être rappelé</h3>
        <p className="mt-1 text-[15px] text-muted">Facultatif. Vos réponses sont jointes à votre demande.</p>
        <div className="mt-6">
          <TestForm formuleId={formuleId} metier={activite} details={{ activite, reponses: details, scores }} />
        </div>
      </div>

      <Button variant="ghost" onClick={onRecommencer} className="-ml-4">
        <RotateCcw aria-hidden /> Recommencer le test
      </Button>
    </div>
  )
}

export default function Test() {
  // choix[0] = index de l'activité (non noté) ; choix[1..8] = points des questions
  const [choix, setChoix] = useState<number[]>([])
  const [etape, setEtape] = useState(0) // 0 = activité, 1..8 = questions, 9 = résultat
  const activite = choix[0] != null ? METIERS[choix[0]] : undefined
  const fini = etape >= NB_ETAPES
  const choisir = (i: number) => {
    setChoix((r) => {
      const n = [...r]
      n[etape] = i
      return n
    })
    setEtape((e) => e + 1)
    window.scrollTo({ top: 0 })
  }
  return (
    <>
      <PageHero
        eyebrow="Test · 9 questions, 2 minutes"
        title="Quelle formule"
        accent="pour vous ?"
        subtitle="9 questions, environ 2 minutes. Le résultat s’affiche tout de suite, sans e-mail."
      />
      <section className="section section-light" aria-live="off">
        <div className="container max-w-2xl">
          {fini ? (
            <Resultat
              activite={activite!}
              reponses={choix.slice(1)}
              onRecommencer={() => {
                setChoix([])
                setEtape(0)
              }}
            />
          ) : (
            <Question
              etapes={etapesPour(activite)}
              index={etape}
              choisi={choix[etape]}
              onChoix={choisir}
              onRetour={() => setEtape((e) => Math.max(0, e - 1))}
            />
          )}
        </div>
      </section>
    </>
  )
}
