// Catalogue unique de l'offre Maison Clerc : uniquement du sur-mesure sur devis.
// Une démarche en 4 temps, des chantiers à combiner, des repères de prix et une offre de lancement.
// Toute page qui parle de l'offre lit ce fichier (accueil, /offres, /test, contact, pages domaines, données structurées).

export type ChantierId =
  | 'ouverture'
  | 'lcb-ft'
  | 'pieces'
  | 'information'
  | 'echeances'
  | 'facturation'
  | 'aide-juridictionnelle'
  | 'pilotage'
  | 'cloture'

/** Slugs de src/data/domaines.ts (liste fermée ici pour éviter une dépendance circulaire). */
export type DomaineSlug =
  | 'droit-de-la-famille'
  | 'droit-du-travail'
  | 'droit-immobilier'
  | 'dommage-corporel'
  | 'droit-penal'
  | 'droit-des-affaires'

export type Chantier = {
  id: ChantierId
  nom: string
  /** Une phrase : ce que le chantier change pour le cabinet. */
  promesse: string
  /** Ce que la mise en place fait concrètement. */
  concretement: string[]
  /** Ce que l'avocat y gagne. */
  gain: string
  /** Domaines où le chantier est le plus utile ; vide = tous les domaines. */
  domaines: DomaineSlug[]
  /** Limite de responsabilité ou de périmètre, affichée à côté du chantier (facultatif). */
  vigilance?: string
}

export const CHANTIERS: Chantier[] = [
  {
    id: 'ouverture',
    nom: 'Ouverture de dossier',
    promesse: 'Du premier contact au dossier ouvert, sans ressaisie.',
    concretement: [
      'Formulaire de premier contact et prise de rendez-vous avec rappels',
      'Pré-vérification des conflits d’intérêts : le client et la partie adverse sont recherchés dans la base clients du cabinet avant le premier rendez-vous',
      'Convention d’honoraires remplie depuis votre modèle, signature électronique et relance jusqu’à signature',
      'Création du dossier et de son arborescence dans vos outils',
    ],
    gain: 'Plus de ressaisie entre la messagerie, l’agenda et le logiciel, et un contrôle des conflits fait avant le premier rendez-vous.',
    domaines: [],
    vigilance: 'La pré-vérification signale des correspondances ; l’appréciation d’un conflit d’intérêts reste celle de l’avocat.',
  },
  {
    id: 'lcb-ft',
    nom: 'Vigilance anti-blanchiment',
    promesse: 'Les obligations de vigilance documentées, dossier par dossier.',
    concretement: [
      'Collecte des pièces d’identité, extraits Kbis et informations sur les bénéficiaires effectifs',
      'Liste de vérification par dossier, selon les opérations concernées',
      'Archivage des pièces et rappel de mise à jour',
    ],
    gain: 'Un dossier de vigilance tenu à jour pour les opérations concernées (transactions immobilières, création de sociétés, fiducie…), et des éléments réunis si l’Ordre contrôle.',
    domaines: ['droit-des-affaires', 'droit-immobilier'],
    vigilance:
      'Maison Clerc fournit l’outil de collecte et de suivi ; l’analyse du risque et la décision restent à l’avocat. Pièces hébergées dans l’Union européenne, accès limités aux personnes désignées par le cabinet.',
  },
  {
    id: 'pieces',
    nom: 'Collecte sécurisée des pièces',
    promesse: 'Les pièces arrivent au bon endroit, et ce qui manque est réclamé.',
    concretement: [
      'Lien de dépôt sécurisé envoyé au client',
      'Accusé de réception et classement automatique dans le bon dossier',
      'Relance des pièces manquantes jusqu’à réception',
    ],
    gain: 'Fini les pièces éparpillées dans les e-mails. Maison Clerc suit les statuts, jamais le contenu des pièces.',
    domaines: ['droit-de-la-famille', 'droit-du-travail', 'dommage-corporel', 'droit-immobilier'],
  },
  {
    id: 'information',
    nom: 'Information du client',
    promesse: 'Vos clients savent où en est leur dossier, sans vous appeler.',
    concretement: [
      'Points d’étape envoyés à partir de modèles que vous validez',
      'Exemples : audience fixée, document attendu, prochaine étape',
      'Envoi depuis l’adresse du cabinet, au nom de l’avocat',
    ],
    gain: 'Beaucoup moins d’appels « où en est mon dossier ? », et un client rassuré.',
    domaines: ['droit-de-la-famille', 'droit-penal', 'dommage-corporel'],
  },
  {
    id: 'echeances',
    nom: 'Échéances et agenda',
    promesse: 'Les échéances saisies par l’avocat ne se perdent plus.',
    concretement: [
      'Audiences et échéances reportées dans l’agenda de l’équipe',
      'Rappels à 30 jours et à 7 jours',
      'Liste du jour pour chaque avocat',
    ],
    gain: 'Moins de risque d’oubli, une équipe qui voit les mêmes échéances.',
    domaines: [],
    vigilance: 'Aucun calcul automatique de délai de procédure : seules les dates saisies par le cabinet sont suivies.',
  },
  {
    id: 'facturation',
    nom: 'Temps et facturation',
    promesse: 'Le temps passé devient du temps facturé, et facturé plus vite.',
    concretement: [
      'Rappel quotidien de saisie des temps',
      'Temps proposés à partir de l’agenda et des e-mails envoyés, validés par l’avocat',
      'Notes d’honoraires préparées, envoyées puis relancées',
      'Rapprochement avec les paiements reçus : les relances s’arrêtent dès le règlement',
    ],
    gain: 'Le temps non saisi est du chiffre d’affaires perdu : c’est souvent le premier gisement du cabinet.',
    domaines: ['droit-des-affaires', 'droit-du-travail'],
  },
  {
    id: 'aide-juridictionnelle',
    nom: 'Aide juridictionnelle',
    promesse: 'Les missions à l’aide juridictionnelle suivies jusqu’au règlement.',
    concretement: [
      'Liste des dossiers à l’aide juridictionnelle et de leur état',
      'Suivi des attestations de fin de mission',
      'Suivi des sommes à percevoir',
    ],
    gain: 'Une charge administrative rarement outillée, et des règlements qui n’attendent plus.',
    domaines: ['droit-de-la-famille', 'droit-penal'],
  },
  {
    id: 'pilotage',
    nom: 'Pilotage du cabinet',
    promesse: 'Les chiffres du cabinet, chaque lundi.',
    concretement: [
      'Tableau de bord : facturé, encaissé, en attente, temps non facturé',
      'Rentabilité par dossier et par client',
      'Rapport du lundi envoyé aux associés',
    ],
    gain: 'Les associés décident sur des chiffres à jour.',
    domaines: [],
  },
  {
    id: 'cloture',
    nom: 'Clôture et archivage',
    promesse: 'Chaque dossier fermé proprement.',
    concretement: [
      'Lettre de fin de mission préparée depuis votre modèle',
      'Restitution des pièces et archivage',
      'Rappel de fin de durée de conservation',
    ],
    gain: 'Des durées de conservation respectées (RGPD) et des dossiers clos sans oubli.',
    domaines: [],
  },
]

/** Chantiers mis en avant sur l'accueil (6). */
export const CHANTIERS_PHARES: ChantierId[] = ['ouverture', 'pieces', 'information', 'facturation', 'echeances', 'pilotage']

export const chantierById = (id: string | null | undefined) => CHANTIERS.find((c) => c.id === id)

/** Lien vers le formulaire de contact, avec le chantier et le domaine éventuels pré-remplis. */
export const lienChantier = (id?: string, metier?: string) => {
  const q = new URLSearchParams()
  if (id) q.set('chantier', id)
  if (metier) q.set('metier', metier)
  const s = q.toString()
  return s ? `/contact?${s}` : '/contact'
}

/** La démarche, en 4 temps. */
export const DEMARCHE: { title: string; text: string }[] = [
  { title: 'Étude offerte', text: 'Une heure trente, sur place ou en visio, pour cartographier le fonctionnement du cabinet et repérer les chantiers utiles.' },
  { title: 'Proposition chiffrée sous 48 h', text: 'Le périmètre, un prix ferme et un délai pour chaque chantier retenu. Vous décidez ensuite.' },
  { title: 'Mise en place', text: 'Un forfait par chantier, dont une semaine de test avant le moindre envoi à vos clients.' },
  { title: 'Accompagnement mensuel', text: 'Hébergement, supervision, corrections et évolutions, avec un point chaque mois.' },
]

/** Repères de prix (HT) : ordres de grandeur, le prix ferme figure dans la proposition. */
export const REPERES_PRIX = {
  miseEnPlace: { minHT: 1500, maxHT: 2500, libelle: 'Mise en place d’un chantier', valeur: 'de 1 500 à 2 500 € HT', detail: 'Forfait selon le périmètre et vos outils.' },
  accompagnement: { minHT: 190, maxHT: 390, libelle: 'Accompagnement mensuel', valeur: 'de 190 à 390 € HT par mois', detail: 'Selon le nombre de chantiers en service.' },
  inclusAccompagnement: [
    'Hébergement dans l’Union européenne',
    'Supervision et alerte en cas de panne',
    'Corrections et petites évolutions',
    'Rapport et point de 30 minutes chaque mois',
  ],
  mention: 'Repères indicatifs : le prix ferme de chaque chantier figure dans la proposition, avant tout engagement. Engagement de 3 mois sur l’accompagnement, puis résiliable chaque mois.',
}

export const OFFRE_LANCEMENT = {
  id: 'lancement',
  places: 3,
  remise: 50,
  titre: '3 cabinets pilotes',
  texte: '−50 % sur la mise en place du premier chantier',
  contrepartie: 'un retour d’expérience chiffré au bout de 3 mois',
}

/** Choix du champ « Ce qui vous intéresse » du formulaire de contact (valeur transmise dans `service`). */
export const CHOIX_CONTACT: { id: string; label: string }[] = [
  ...CHANTIERS.map((c) => ({ id: c.id, label: c.nom })),
  { id: OFFRE_LANCEMENT.id, label: `Offre de lancement : ${OFFRE_LANCEMENT.titre}` },
  { id: 'je-ne-sais-pas', label: 'Je ne sais pas encore' },
]

export const REPONSE_PRIX =
  'Chaque cabinet reçoit un devis. À titre de repère, la mise en place d’un chantier se situe de 1 500 à 2 500 € HT selon le périmètre, et l’accompagnement mensuel de 190 à 390 € HT. Le prix ferme figure dans la proposition, remise sous 48 h après l’étude offerte. Trois cabinets pilotes bénéficient de −50 % sur la mise en place de leur premier chantier, en échange d’un retour d’expérience chiffré au bout de 3 mois.'
