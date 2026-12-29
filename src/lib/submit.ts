import { SITE, isSet } from './site'

export type Origine = 'contact' | 'calculateur' | 'diagnostic'

/** Corps JSON envoyé en POST à SITE.formEndpoint (mêmes noms que les colonnes de la table « demandes »). */
export type Demande = {
  source: Origine
  origine?: Origine
  prenom?: string
  nom?: string
  entreprise?: string
  metier?: string
  email: string
  telephone?: string
  message?: string
  preference_contact?: 'appel' | 'email'
  /** « Ce qui vous intéresse » : id de formule (cabinet, cabinet-plus, sur-mesure), « lancement » ou « je-ne-sais-pas ». */
  service?: string
  consentement: boolean
  simulateur?: Record<string, number>
  /** Données propres au formulaire, notamment les réponses du test. */
  details?: Record<string, unknown>
  /** Champ piège anti-spam : toujours vide pour un humain. */
  website?: string
}

export type SubmitResult = { ok: true } | { ok: false; error: string }

/**
 * Envoie la demande en POST JSON à SITE.formEndpoint.
 * Succès uniquement si le serveur répond 2xx. Sans adresse configurée, renvoie une erreur.
 */
export async function submitDemande(d: Demande): Promise<SubmitResult> {
  // Honeypot rempli : robot. On n'envoie rien et on ne révèle pas le filtre.
  if (d.website && d.website.trim() !== '') return { ok: true }
  if (!isSet(SITE.formEndpoint)) return { ok: false, error: 'endpoint-manquant' }
  const body = { ...d, website: undefined, page: typeof window !== 'undefined' ? window.location.pathname : null }
  try {
    const res = await fetch(SITE.formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    })
    return res.ok ? { ok: true } : { ok: false, error: `http-${res.status}` }
  } catch {
    return { ok: false, error: 'reseau' }
  }
}
