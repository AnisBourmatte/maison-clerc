import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CircleCheck, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox, FieldError, Input, Label, NativeSelect, Textarea } from '@/components/ui/form'
import { submitDemande, type Demande } from '@/lib/submit'
import { CHOIX_CONTACT } from '@/data/catalogue'
import { METIERS } from '@/data/domaines'
import { cn } from '@/lib/utils'

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/
const PHONE_RE = /^[+\d][\d\s.-]{7,18}$/

type Errors = Record<string, string>

function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string
  label: string
  error?: string
  optional?: boolean
  children: ReactNode
}) {
  return (
    <div>
      <Label htmlFor={id}>
        {label}
        {optional && <span className="font-normal text-muted"> (facultatif)</span>}
      </Label>
      {children}
      <FieldError id={`${id}-err`}>{error}</FieldError>
    </div>
  )
}

function Consent({
  id,
  checked,
  onChange,
  error,
  label,
}: {
  id: string
  checked: boolean
  onChange: (v: boolean) => void
  error?: string
  label?: ReactNode
}) {
  return (
    <div>
      <div className="flex gap-3">
        <Checkbox
          id={id}
          checked={checked}
          onCheckedChange={(v) => onChange(v === true)}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
          aria-required
        />
        <label htmlFor={id} className="text-[15px] leading-relaxed text-encre">
          {label ??
            'J’accepte que Maison Clerc utilise ces informations pour répondre à ma demande. Elles sont conservées 3 ans après notre dernier échange.'}{' '}
          <Link to="/confidentialite" className="font-medium text-bordeaux underline underline-offset-2">
            Politique de confidentialité
          </Link>
        </label>
      </div>
      <FieldError id={`${id}-err`}>{error}</FieldError>
    </div>
  )
}

function Success({ title, children }: { title: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <div
      ref={(el) => {
        ref.current = el
        el?.focus()
      }}
      tabIndex={-1}
      role="status"
      className="rounded-[2px] border border-signe/40 bg-signe/10 p-6 outline-none"
    >
      <CircleCheck className="size-8 text-signe" aria-hidden />
      <p className="mt-3 font-display text-xl font-semibold">{title}</p>
      <div className="mt-2 text-encre">{children}</div>
    </div>
  )
}

function useForm<T extends Record<string, string>>(initial: T) {
  const [values, setValues] = useState<T>(initial)
  const [website, setWebsite] = useState('')
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [serverError, setServerError] = useState('')
  const bind = (name: keyof T & string) => ({
    id: name,
    name,
    value: values[name],
    onChange: (e: { target: { value: string } }) => setValues((v) => ({ ...v, [name]: e.target.value })),
    'aria-invalid': !!errors[name],
    'aria-describedby': errors[name] ? `${name}-err` : undefined,
  })
  const honeypot = (
    // Champ piège anti-spam : invisible et hors du parcours clavier, les humains le laissent vide.
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Ne pas remplir
        <input type="text" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </label>
    </div>
  )
  return { values, consent, setConsent, errors, setErrors, status, setStatus, serverError, setServerError, bind, website, honeypot }
}

function validate(v: Record<string, string>, consent: boolean, required: string[]) {
  const e: Errors = {}
  const labels: Record<string, string> = {
    site: 'l’adresse de votre site',
    prenom: 'votre prénom',
    nom: 'votre nom',
    entreprise: 'le nom de votre entreprise',
    metier: 'votre métier',
    email: 'votre e-mail',
    telephone: 'votre téléphone',
  }
  for (const k of required) if (!v[k]?.trim()) e[k] = `Indiquez ${labels[k] ?? 'ce champ'}.`
  if (v.email?.trim() && !EMAIL_RE.test(v.email.trim())) e.email = 'Cet e-mail semble incomplet. Exemple : nom@entreprise.fr'
  if (v.telephone?.trim() && !PHONE_RE.test(v.telephone.trim())) e.telephone = 'Ce numéro semble incomplet. Exemple : 06 12 34 56 78'
  if (!consent) e.consent = 'Cochez cette case pour que nous puissions vous répondre.'
  return e
}

function focusFirstError(form: HTMLFormElement, errors: Errors) {
  const first = Object.keys(errors)[0]
  const el = form.querySelector<HTMLElement>(first === 'consent' ? '[role="checkbox"]' : `[name="${first}"]`)
  el?.focus()
}

/* ---------- Formulaire du calculateur ---------- */

export function EstimationForm({ simulateur }: { simulateur: Record<string, number> }) {
  const f = useForm({ prenom: '', entreprise: '', metier: '', email: '', telephone: '' })
  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault()
    const errs = validate(f.values, f.consent, ['prenom', 'entreprise', 'metier', 'email'])
    f.setErrors(errs)
    if (Object.keys(errs).length) {
      focusFirstError(ev.currentTarget, errs)
      return
    }
    f.setStatus('sending')
    const d: Demande = {
      source: 'calculateur',
      origine: 'calculateur',
      website: f.website,
      ...f.values,
      telephone: f.values.telephone || undefined,
      consentement: true,
      simulateur,
    }
    const res = await submitDemande(d)
    if (res.ok) f.setStatus('done')
    else {
      f.setStatus('error')
      f.setServerError('L’envoi n’a pas abouti. Réessayez dans un instant, ou écrivez-nous à contact@maisonclerc.fr.')
    }
  }
  if (f.status === 'done')
    return (
      <Success title={`Merci ${f.values.prenom}, votre demande est bien reçue.`}>
        Nous vous recontactons sous 48 h ouvrées pour vous envoyer votre estimation et fixer votre étude offerte. Vous pouvez aussi{' '}
        <Link to="/contact" className="font-medium text-bordeaux underline">
          réserver 30 min
        </Link>{' '}
        dès maintenant.
      </Success>
    )
  return (
    <form noValidate onSubmit={onSubmit} className="on-light relative grid gap-5 sm:grid-cols-2">
      {f.honeypot}
      <Field id="prenom" label="Prénom" error={f.errors.prenom}>
        <Input autoComplete="given-name" {...f.bind('prenom')} />
      </Field>
      <Field id="entreprise" label="Entreprise" error={f.errors.entreprise}>
        <Input autoComplete="organization" {...f.bind('entreprise')} />
      </Field>
      <Field id="metier" label="Domaine de pratique" error={f.errors.metier}>
        <NativeSelect {...f.bind('metier')}>
          <option value="" disabled>
            Choisissez
          </option>
          {METIERS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </NativeSelect>
      </Field>
      <Field id="email" label="E-mail" error={f.errors.email}>
        <Input type="email" inputMode="email" autoComplete="email" {...f.bind('email')} />
      </Field>
      <Field id="telephone" label="Téléphone" optional error={f.errors.telephone}>
        <Input type="tel" inputMode="tel" autoComplete="tel" {...f.bind('telephone')} />
      </Field>
      <div className="sm:col-span-2">
        <Consent id="consent-calc" checked={f.consent} onChange={f.setConsent} error={f.errors.consent} />
      </div>
      {f.status === 'error' && (
        <p role="alert" className="text-sm font-medium text-red-700 sm:col-span-2">
          {f.serverError}
        </p>
      )}
      <div className="sm:col-span-2">
        <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={f.status === 'sending'}>
          {f.status === 'sending' ? (
            <>
              <Loader2 className="animate-spin" aria-hidden /> Envoi en cours…
            </>
          ) : (
            'Recevoir mon estimation'
          )}
        </Button>
      </div>
    </form>
  )
}

/* ---------- Formulaire de contact ---------- */

/** Valeur de départ de « Ce qui vous intéresse » : uniquement un choix connu (?formule=<id>). */
/** Métier transmis par le lien (?metier=…), s'il fait partie des choix proposés. */
const metierInitial = (m: string | null): string => (m && (METIERS as readonly string[]).includes(m) ? m : '')

function formuleInitiale(id: string | null): string {
  return CHOIX_CONTACT.some((c) => c.id === id) ? id! : ''
}

const PREFS = [
  { v: 'appel', l: 'Appel' },

  { v: 'email', l: 'E-mail' },
] as const

export function ContactForm() {
  // ?formule=<id> : présélectionne « Ce qui vous intéresse »
  const [params] = useSearchParams()
  const f = useForm({
    service: formuleInitiale(params.get('formule')),
    nom: '',
    entreprise: '',
    metier: metierInitial(params.get('metier')),
    telephone: '',
    email: '',
    message: '',
    preference_contact: 'appel',
  })
  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault()
    const req = ['nom', 'entreprise', 'metier', 'email']
    if (f.values.preference_contact !== 'email') req.push('telephone')
    const errs = validate(f.values, f.consent, req)
    f.setErrors(errs)
    if (Object.keys(errs).length) {
      focusFirstError(ev.currentTarget, errs)
      return
    }
    f.setStatus('sending')
    const { preference_contact, ...rest } = f.values
    const res = await submitDemande({
      source: 'contact',
      website: f.website,
      ...rest,
      service: rest.service || undefined,
      origine: 'contact',
      telephone: rest.telephone || undefined,
      message: rest.message || undefined,
      preference_contact: preference_contact as Demande['preference_contact'],
      consentement: true,
    })
    if (res.ok) f.setStatus('done')
    else {
      f.setStatus('error')
      f.setServerError('L’envoi n’a pas abouti. Réessayez dans un instant, ou écrivez-nous à contact@maisonclerc.fr.')
    }
  }
  if (f.status === 'done') {
    const by = { appel: 'par téléphone', email: 'par e-mail' }[f.values.preference_contact as 'appel' | 'email']
    return (
      <Success title="Message envoyé.">
        Merci {f.values.nom.split(' ')[0]}. Nous vous répondons {by} sous 48 h ouvrées.
      </Success>
    )
  }
  const telRequired = f.values.preference_contact !== 'email'
  return (
    <form noValidate onSubmit={onSubmit} className="on-light relative grid gap-5 sm:grid-cols-2">
      {f.honeypot}
      <div className="sm:col-span-2">
        <Field id="service" label="Ce qui vous intéresse" optional>
          <NativeSelect {...f.bind('service')}>
            <option value="">Choisissez</option>
            {CHOIX_CONTACT.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </NativeSelect>
        </Field>
      </div>
      <Field id="nom" label="Nom" error={f.errors.nom}>
        <Input autoComplete="name" {...f.bind('nom')} />
      </Field>
      <Field id="entreprise" label="Entreprise" error={f.errors.entreprise}>
        <Input autoComplete="organization" {...f.bind('entreprise')} />
      </Field>
      <Field id="metier" label="Domaine de pratique" error={f.errors.metier}>
        <NativeSelect {...f.bind('metier')}>
          <option value="" disabled>
            Choisissez
          </option>
          {METIERS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </NativeSelect>
      </Field>
      <Field id="telephone" label="Téléphone" optional={!telRequired} error={f.errors.telephone}>
        <Input type="tel" inputMode="tel" autoComplete="tel" {...f.bind('telephone')} />
      </Field>
      <div className="sm:col-span-2">
        <Field id="email" label="E-mail" error={f.errors.email}>
          <Input type="email" inputMode="email" autoComplete="email" {...f.bind('email')} />
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field id="message" label="Votre message" optional>
          <Textarea
            {...f.bind('message')}
            placeholder="Ex. : je souhaite mieux suivre les provisions, pièces et conventions de mon cabinet."
          />
        </Field>
      </div>
      <fieldset className="sm:col-span-2">
        <legend className="mb-2 text-sm font-medium">Comment préférez-vous être recontacté ?</legend>
        <div className="flex flex-wrap gap-2">
          {PREFS.map((p) => (
            <label
              key={p.v}
              className={cn(
                'cursor-pointer rounded-[2px] border px-5 py-2.5 text-[15px] font-medium transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-bordeaux',
                f.values.preference_contact === p.v ? 'border-bordeaux bg-bordeaux-pale text-bordeaux' : 'border-line bg-white text-encre',
              )}
            >
              <input
                type="radio"
                name="preference_contact"
                value={p.v}
                checked={f.values.preference_contact === p.v}
                onChange={f.bind('preference_contact').onChange}
                className="sr-only"
              />
              {p.l}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="sm:col-span-2">
        <Consent id="consent-contact" checked={f.consent} onChange={f.setConsent} error={f.errors.consent} />
      </div>
      {f.status === 'error' && (
        <p role="alert" className="text-sm font-medium text-red-700 sm:col-span-2">
          {f.serverError}
        </p>
      )}
      <div className="sm:col-span-2">
        <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={f.status === 'sending'}>
          {f.status === 'sending' ? (
            <>
              <Loader2 className="animate-spin" aria-hidden /> Envoi en cours…
            </>
          ) : (
            'Envoyer ma demande'
          )}
        </Button>
      </div>
    </form>
  )
}

/* ---------- Formulaire du test « Quelle formule pour vous ? » ---------- */

export function TestForm({ formuleId, metier, details }: { formuleId: string | null; metier?: string; details: Record<string, unknown> }) {
  const f = useForm({ prenom: '', email: '', telephone: '' })
  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault()
    const errs = validate(f.values, f.consent, ['prenom', 'email'])
    f.setErrors(errs)
    if (Object.keys(errs).length) {
      focusFirstError(ev.currentTarget, errs)
      return
    }
    f.setStatus('sending')
    const res = await submitDemande({
      // « diagnostic » : valeur technique attendue par la table demandes (supabase/demandes.sql)
      source: 'diagnostic',
      origine: 'diagnostic',
      service: formuleId ?? undefined,
      metier,
      website: f.website,
      prenom: f.values.prenom,
      email: f.values.email,
      telephone: f.values.telephone || undefined,
      consentement: true,
      details,
    })
    if (res.ok) f.setStatus('done')
    else {
      f.setStatus('error')
      f.setServerError('L’envoi n’a pas abouti. Réessayez dans un instant, ou écrivez-nous à contact@maisonclerc.fr.')
    }
  }
  if (f.status === 'done')
    return (
      <Success title={`Merci ${f.values.prenom}, c’est noté.`}>
        Vous recevez votre résultat à l’adresse {f.values.email}, et nous vous rappelons sous 48 h ouvrées.
      </Success>
    )
  return (
    <form noValidate onSubmit={onSubmit} className="on-light relative grid gap-5 sm:grid-cols-2">
      {f.honeypot}
      <Field id="prenom" label="Prénom" error={f.errors.prenom}>
        <Input autoComplete="given-name" {...f.bind('prenom')} />
      </Field>
      <Field id="email" label="E-mail" error={f.errors.email}>
        <Input type="email" inputMode="email" autoComplete="email" {...f.bind('email')} />
      </Field>
      <Field id="telephone" label="Téléphone" optional error={f.errors.telephone}>
        <Input type="tel" inputMode="tel" autoComplete="tel" {...f.bind('telephone')} />
      </Field>
      <div className="sm:col-span-2">
        <Consent id="consent-diag" checked={f.consent} onChange={f.setConsent} error={f.errors.consent} />
      </div>
      {f.status === 'error' && (
        <p role="alert" className="text-sm font-medium text-red-700 sm:col-span-2">
          {f.serverError}
        </p>
      )}
      <div className="sm:col-span-2">
        <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={f.status === 'sending'}>
          {f.status === 'sending' ? (
            <>
              <Loader2 className="animate-spin" aria-hidden /> Envoi en cours…
            </>
          ) : (
            'Recevoir mon résultat'
          )}
        </Button>
      </div>
    </form>
  )
}
