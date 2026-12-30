import { Link, Navigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { BeforeAfter, BookButton, ExampleTag, FaqList, FinalCta, PageHero, SectionTitle } from '@/components/site/blocks'
import { lienFormule } from '@/components/site/Formules'
import { Reveal } from '@/components/site/Reveal'
import { Button } from '@/components/ui/button'
import { OFFRE_LANCEMENT, formuleById } from '@/data/catalogue'
import { DOMAINES, domaineBySlug } from '@/data/domaines'

export default function Domaine({ slug }: { slug: string }) {
  const d = domaineBySlug(slug)
  if (!d) return <Navigate to="/" replace />
  const f = formuleById(d.formule)
  if (!f) return <Navigate to="/" replace />
  return (
    <>
      <PageHero
        eyebrow={`Domaine ${['I.', 'II.', 'III.', 'IV.', 'V.', 'VI.', 'VII.', 'VIII.'][Math.max(0, DOMAINES.indexOf(d))]} · ${d.nom}`}
        title={d.nom}
        subtitle={
          <>
            {d.subtitle}
            {d.pour && (
              <span className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted">
                <span className="font-semibold text-encre">Pour :</span>
                {d.pour.split(', ').map((item) => (
                  <span className="chip" key={item}>
                    {item}
                  </span>
                ))}
              </span>
            )}
          </>
        }
      >
        <BookButton />
      </PageHero>
      <section className="section section-light" aria-labelledby="t-taches">
        <div className="container">
          <SectionTitle
            id="t-taches"
            eyebrow="Au quotidien"
            title="Les tâches qui"
            accent="retiennent les dossiers."
            intro="Dans un cabinet, les démarches administratives s’ajoutent au temps consacré au droit et aux clients."
          />
          <ul className="grid gap-x-8 gap-y-7 md:grid-cols-3">
            {d.taches.map((x, i) => (
              <Reveal as="li" key={x.title} delay={i * 50} className="border-t border-line pt-5">
                <span className="numero">{['I.', 'II.', 'III.'][i]}</span>
                <h3 className="mt-4">{x.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{x.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <section className="section section-alt" aria-labelledby="t-autos">
        <div className="container">
          <SectionTitle id="t-autos" eyebrow="Une organisation plus régulière" title="Ce que Maison Clerc" accent="peut automatiser." />
          <div className="space-y-8">
            {d.autos.map((x, i) => (
              <Reveal key={x.title} className="grid gap-6 border-t border-line pt-6 md:grid-cols-[1fr_1.2fr] md:gap-10">
                <div>
                  <span className="numero">{['I.', 'II.', 'III.', 'IV.'][i]}</span>
                  <h3 className="mt-3">{x.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{x.text}</p>
                </div>
                <BeforeAfter before={x.before} after={x.after} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-light" aria-labelledby="t-journees">
        <div className="container">
          <SectionTitle id="t-journees" eyebrow="Exemples de situations" title="Une journée" accent="qui suit son cours." />
          <ExampleTag />
          <div className={`mt-6 grid gap-5 ${d.journees.length === 1 ? 'md:grid-cols-1' : 'md:grid-cols-2'}`}>
            {d.journees.map((x, i) => {
              const formule = formuleById(x.formule)
              return (
                <article key={x.situation} className="border-t border-line py-5">
                  <p className="numero">{['I.', 'II.', 'III.', 'IV.'][i]}</p>
                  <h3 className="mt-3">{x.situation}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{x.reponse ?? formule?.promesse}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>
      {d.encadre && (
        <section className="section section-bordeaux" aria-labelledby="t-encadre">
          <div className="container grid gap-8 md:grid-cols-[1fr_1.5fr]">
            <h2 id="t-encadre">{d.encadre.titre}</h2>
            <ul className="divide-y divide-line border-y border-line">
              {d.encadre.points.map((x, i) => (
                <li key={x} className="flex gap-4 py-4">
                  <span className="numero">{['I.', 'II.', 'III.', 'IV.'][i]}</span>
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <section className="section section-alt" aria-labelledby="t-formule">
        <div className="container">
          <div className="survol-carte overflow-hidden rounded-[2px] border border-line bg-papier shadow-soft">
            <div className="bg-bordeaux px-6 py-4 text-ivoire md:px-9">
              <p className="eyebrow eyebrow-dark">Formule conseillée</p>
              <h2 id="t-formule" className="mt-1 text-[32px]">
                {f.nom}
              </h2>
            </div>
            <div className="grid gap-8 p-6 md:grid-cols-[1fr_1.2fr] md:p-9">
              <div>
                <p className="text-[15px] leading-relaxed text-muted">{f.promesse}</p>
                <p className="mt-5 font-display text-3xl">{f.prix}</p>
                <p className="mt-1 text-sm text-muted">{f.sousPrix}</p>
                <Button asChild size="lg" className="mt-6">
                  <Link to={lienFormule(f.id, d.metier)}>
                    Parler de cette formule <ArrowRight className="size-4" strokeWidth={1.5} />
                  </Link>
                </Button>
                {d.formule === OFFRE_LANCEMENT.formule && (
                  <p className="mt-3 text-xs text-muted">Offre de lancement limitée à {OFFRE_LANCEMENT.places} places.</p>
                )}
              </div>
              <div>
                <h3>{d.formuleListe?.titre ?? f.titreListe}</h3>
                <ul className="mt-4 divide-y divide-line">
                  {(d.formuleListe?.items ?? f.inclus.map((x) => `${x.label ? `${x.label} : ` : ''}${x.texte}`)).map((x) => (
                    <li key={x} className="py-3 text-sm leading-relaxed">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-light" aria-labelledby="t-faq-domaine">
        <div className="container grid gap-8 lg:grid-cols-[1fr_1.6fr]">
          <h2 id="t-faq-domaine">
            Questions <span className="accent">fréquentes.</span>
          </h2>
          <FaqList items={d.faq} />
        </div>
      </section>
      <FinalCta title={d.final} />
    </>
  )
}
