import { type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Sceau } from './Sceau'
import { ArrowRight, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Reveal } from './Reveal'
import { SITE, isSet } from '@/lib/site'
import { cn } from '@/lib/utils'

export function ExampleTag({ dark, className }: { dark?: boolean; className?: string }) {
  return (
    <span className={cn('example-tag border-line text-muted', dark && 'border-white/20 text-muted-dark', className)}>
      Données d’exemple
    </span>
  )
}
export function BookButton({
  size = 'lg',
  className,
  variant = 'primary',
}: {
  size?: 'sm' | 'md' | 'lg'
  className?: string
  variant?: 'primary' | 'dark' | 'outline' | 'outline-dark' | 'white'
}) {
  return (
    <Button asChild size={size} variant={variant} className={className}>
      <Link to="/contact">
        Réserver 30 min <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden />
      </Link>
    </Button>
  )
}
export function Eyebrow({ children, dark, className }: { children: ReactNode; dark?: boolean; className?: string }) {
  return <p className={cn('eyebrow', dark && 'eyebrow-dark', className)}>{children}</p>
}
function TitleText({ title, accent, dark }: { title: ReactNode; accent?: ReactNode; dark?: boolean }) {
  return (
    <>
      {title}
      {accent && (
        <>
          {' '}
          <span className={cn('block', dark ? 'accent-dark' : 'accent')}>{accent}</span>
        </>
      )}
    </>
  )
}

export function PageHero({
  title,
  accent,
  subtitle,
  children,
  eyebrow,
  before,
}: {
  title: ReactNode
  accent?: ReactNode
  subtitle?: ReactNode
  children?: ReactNode
  eyebrow?: ReactNode
  before?: ReactNode
}) {
  return (
    <section className="section section-alt border-b border-line">
      <div className="container max-w-5xl">
        {before}
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="mt-5 max-w-4xl">
          <TitleText title={title} accent={accent} />
        </h1>
        <span className="mt-6 block h-px w-16 bg-bordeaux" aria-hidden />
        {subtitle && <div className="lead mt-6 max-w-3xl text-[17px] leading-relaxed">{subtitle}</div>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  )
}
export function SectionTitle({
  title,
  accent,
  intro,
  eyebrow,
  dark,
  center,
  id,
}: {
  title: ReactNode
  accent?: ReactNode
  intro?: ReactNode
  eyebrow?: ReactNode
  dark?: boolean
  center?: boolean
  id?: string
}) {
  return (
    <div className={cn('mb-10 max-w-3xl', center && 'mx-auto text-center')}>
      <Reveal>
        {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
        <h2 id={id} className="mt-4">
          <TitleText title={title} accent={accent} dark={dark} />
        </h2>
        {intro && <p className="lead mt-5 text-[17px] leading-relaxed">{intro}</p>}
      </Reveal>
    </div>
  )
}
export function FinalCta({
  title,
  accent,
  text,
  secondary = true,
  children,
}: {
  title: ReactNode
  accent?: ReactNode
  text?: ReactNode
  secondary?: boolean
  children?: ReactNode
}) {
  return (
    <section className="section section-bordeaux on-dark">
      <div className="container flex flex-col items-center text-center">
        <Sceau className="mb-7 w-20 text-bordeaux-soft md:w-24" monogramme="fill-ivoire" />
        <div className="max-w-3xl">
          <h2>
            <TitleText title={title} accent={accent} dark />
          </h2>
          {text && <p className="mt-5 text-[17px] leading-relaxed text-muted-dark md:text-lg">{text}</p>}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <BookButton variant="white" />
            {secondary && (
              <Button asChild variant="outline-dark" size="lg">
                <Link to="/test">Faire le test en 2 minutes</Link>
              </Button>
            )}
            {children}
          </div>
        </div>
      </div>
    </section>
  )
}
export type Faq = { q: string; a: ReactNode }
export function FaqList({ items, className }: { items: Faq[]; className?: string }) {
  return (
    <dl className={cn('divide-y divide-line border-y border-line', className)}>
      {items.map((x) => (
        <div key={x.q} className="py-5">
          <dt className="font-display text-xl font-semibold">{x.q}</dt>
          <dd className="mt-2 leading-relaxed text-muted">{x.a}</dd>
        </div>
      ))}
    </dl>
  )
}
export function CheckList({ items, dark, className }: { items: ReactNode[]; dark?: boolean; className?: string }) {
  return (
    <ul className={cn('space-y-4', className)}>
      {items.map((x, i) => (
        <li key={i} className="flex gap-3">
          <Check className={cn('mt-1 size-4 shrink-0', dark ? 'text-bordeaux-soft' : 'text-bordeaux')} strokeWidth={1.5} aria-hidden />
          <span>{x}</span>
        </li>
      ))}
    </ul>
  )
}
export const METHOD_STEPS = [
  { title: 'Appel de 30 minutes', text: 'Nous échangeons sur le fonctionnement du cabinet et les tâches qui prennent du temps.' },
  { title: 'Étude offerte', text: 'Une heure trente pour cartographier les tâches et vérifier ce qui peut être automatisé.' },
  { title: 'Proposition chiffrée', text: 'Vous recevez sous 48 heures un périmètre, un prix et un calendrier précis.' },
  { title: 'Mise en service et suivi', text: 'En deux semaines, dont une semaine de test avant tout envoi, puis un suivi mensuel.' },
]
export function MethodSteps({ dark, steps = METHOD_STEPS }: { dark?: boolean; steps?: { title: string; text: string }[] }) {
  return (
    <ol className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
      {steps.map((s, i) => (
        <Reveal
          as="li"
          key={s.title}
          delay={i * 60}
          className={cn('relative border-t pt-5 lg:border-t-0 lg:pt-0', dark ? 'border-white/15' : 'border-line')}
        >
          <div className="relative mb-4 flex items-center lg:mb-5">
            <span
              className={cn(
                'numero relative z-10 inline-flex size-12 items-center justify-center rounded-full border bg-ivoire text-2xl',
                dark ? 'border-white/20 bg-noir text-bordeaux-soft' : 'border-bordeaux/30',
              )}
            >
              {['I.', 'II.', 'III.', 'IV.'][i] ?? `${i + 1}.`}
            </span>
            {i < steps.length - 1 && (
              <span className={cn('absolute left-12 right-[-1.5rem] top-1/2 hidden h-px lg:block', dark ? 'bg-white/15' : 'bg-line')} />
            )}
          </div>
          <h3>{s.title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.text}</p>
        </Reveal>
      ))}
    </ol>
  )
}
export function BeforeAfter({ before, after }: { before: string[]; after: string[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="border-t border-line pt-4">
        <h3>Sans automatisation</h3>
        <ul className="mt-3 space-y-2 text-sm text-muted">
          {before.map((x) => (
            <li key={x}>— {x}</li>
          ))}
        </ul>
      </div>
      <div className="border-t border-bordeaux pt-4">
        <h3>Avec Maison Clerc</h3>
        <ul className="mt-3 space-y-2 text-sm text-muted">
          {after.map((x) => (
            <li key={x}>— {x}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
export const fondateurPret = () => isSet(SITE.fondateur.photo) && isSet(SITE.fondateur.texte)
export function FounderPhoto({ className }: { className?: string }) {
  return <img src={SITE.fondateur.photo} alt={SITE.fondateur.photoAlt} className={cn('w-full object-cover', className)} />
}
