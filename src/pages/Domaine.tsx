import { Link, Navigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { BeforeAfter, BookButton, ExampleTag, FaqList, FinalCta, PageHero, SectionTitle } from '@/components/site/blocks'
import { ChantiersGrid } from '@/components/site/Chantiers'
import { Reveal } from '@/components/site/Reveal'
import { Button } from '@/components/ui/button'
import { chantierById, lienChantier } from '@/data/catalogue'
import { DOMAINES, domaineBySlug } from '@/data/domaines'

export default function Domaine({ slug }: { slug: string }) {
  const d = domaineBySlug(slug)
  if (!d) return <Navigate to="/" replace />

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
              return (
                <article key={x.situation} className="border-t border-line py-5">
                  <p className="numero">{['I.', 'II.', 'III.', 'IV.'][i]}</p>
                  <h3 className="mt-3">{x.situation}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{x.reponse ?? chantierById(x.chantier)?.promesse}</p>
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
      <section className="section section-alt" aria-labelledby="t-chantiers-conseilles">
        <div className="container">
          <SectionTitle id="t-chantiers-conseilles" eyebrow="Sur mesure" title="Chantiers" accent="conseillés." />
          <ChantiersGrid ids={d.chantiers} compact />
          <Button asChild size="lg" className="mt-7">
            <Link to={lienChantier(d.chantiers[0], d.metier)}>
              Demander une étude <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden />
            </Link>
          </Button>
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
