import { Mail, MapPin, Phone } from 'lucide-react'
import { PageHero } from '@/components/site/blocks'
import { ContactForm } from '@/components/site/forms'
import { SITE, isSet } from '@/lib/site'

function Calendrier() {
  if (!isSet(SITE.calendly)) return null
  return (
    <iframe
      title="Choisir un créneau de 30 minutes"
      src={`${SITE.calendly}?hide_gdpr_banner=1&locale=fr`}
      className="mt-6 h-[640px] w-full border border-line bg-papier"
      loading="lazy"
    />
  )
}
export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact · réponse sous 48 h ouvrées"
        title="Réservez 30 minutes,"
        accent="ou écrivez-nous."
        subtitle="Un premier échange pour comprendre le fonctionnement de votre cabinet. Si c’est pertinent, nous fixons ensuite l’étude offerte."
      />
      <section className="section section-light">
        <div className="container grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-start">
          <div className="card order-2 p-5 md:p-8 lg:order-1">
            <p className="eyebrow">Votre demande</p>
            <h2 className="mt-4 text-2xl md:text-3xl">Votre message</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">Réponse sous 48 h ouvrées.</p>
            <div className="mt-7">
              <ContactForm />
            </div>
          </div>
          <aside
            className="card order-1 p-5 md:order-2 md:p-8 lg:sticky lg:top-[calc(var(--header-height)+1.5rem)]"
            aria-labelledby="t-resa"
          >
            <p className="eyebrow">Premier échange</p>
            <h2 id="t-resa" className="mt-4 text-2xl md:text-3xl">
              Réserver 30 min
            </h2>
            <p className="mt-2 text-muted">
              {isSet(SITE.calendly)
                ? 'Choisissez un créneau, par téléphone ou en visio.'
                : 'Laissez votre message : nous vous proposerons un créneau par téléphone ou en visio.'}
            </p>
            <Calendrier />
            <div className="mt-7 border-t border-line pt-6">
              <h3 className="font-display text-xl">Ce qui se passe ensuite</h3>
              <ol className="mt-4 space-y-4">
                {[
                  ['I.', 'Réponse sous 48 h ouvrées.'],
                  ['II.', 'Échange de 30 minutes.'],
                  ['III.', 'Étude offerte si utile.'],
                ].map(([n, text]) => (
                  <li key={n} className="flex gap-3 text-[15px] leading-relaxed">
                    <span className="numero shrink-0">{n}</span>
                    <span>{text}</span>
                  </li>
                ))}
              </ol>
            </div>
            <ul className="mt-6 space-y-4 text-sm">
              {isSet(SITE.phoneDisplay) && isSet(SITE.phoneHref) && (
                <li className="flex gap-3">
                  <Phone className="mt-0.5 size-4 shrink-0 text-bordeaux" strokeWidth={1.25} aria-hidden />
                  <a className="hover:underline" href={SITE.phoneHref}>
                    {SITE.phoneDisplay}
                  </a>
                </li>
              )}
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-bordeaux" strokeWidth={1.25} aria-hidden />
                <a className="hover:underline" href={`mailto:${SITE.email}`}>
                  {SITE.email}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-bordeaux" strokeWidth={1.25} aria-hidden />
                <span>Saint-Maur-des-Fossés · Île-de-France · France en visio</span>
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  )
}
