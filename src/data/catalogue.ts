// Catalogue unique des offres Maison Clerc : source des prix et des formules.
export type FormuleId = 'cabinet' | 'cabinet-plus' | 'sur-mesure'
export type Ligne = { label?: string; texte: string }
export type Formule = {
  id: FormuleId; nom: string; promesse: string; prix: string; sousPrix: string
  miseEnServiceHT: number | null; mensuelHT: number | null; conseille: boolean
  titreListe: string; inclus: Ligne[]; cta: string
}

export const FORMULES: Formule[] = [
  {
    id: 'cabinet', nom: 'Cabinet', promesse: 'Vos provisions, vos honoraires et vos pièces se relancent tout seuls.',
    prix: '190 € HT/mois', sousPrix: '1 490 € HT de mise en service', miseEnServiceHT: 1490, mensuelHT: 190, conseille: false,
    titreListe: 'Inclus :', inclus: [
      { texte: 'Relance des provisions et des honoraires impayés 1, 15 et 30 jours après l’échéance, puis alerte pour vous' },
      { texte: 'Relance des pièces manquantes jusqu’à réception' },
      { texte: 'Envoi et relance des conventions d’honoraires jusqu’à signature' },
      { texte: 'Accueil du nouveau client : message de bienvenue et liste des pièces' },
      { texte: 'Rappels par SMS en plus des e-mails (SMS refacturés à prix coûtant)' },
    ], cta: 'Choisir Cabinet',
  },
  {
    id: 'cabinet-plus', nom: 'Cabinet+', promesse: 'Les relances, plus l’accueil des nouvelles demandes et vos chiffres chaque lundi.',
    prix: '390 € HT/mois', sousPrix: '2 490 € HT de mise en service', miseEnServiceHT: 2490, mensuelHT: 390, conseille: true,
    titreListe: 'Tout Cabinet, plus :', inclus: [
      { texte: 'Réponse immédiate aux premières demandes (site, e-mail), prise de rendez-vous et rappels' },
      { texte: 'Suivi du temps passé et préparation des factures' },
      { texte: 'Rapport du lundi : provisions dues, dossiers en attente de pièces, conventions non signées, temps saisi' },
      { texte: 'Publications LinkedIn préparées à partir de quelques lignes, validées par l’avocat avant publication' },
      { texte: 'Un point de 30 minutes par mois' },
    ], cta: 'Choisir Cabinet+',
  },
  {
    id: 'sur-mesure', nom: 'Sur mesure', promesse: 'Vos outils et vos processus reliés selon les règles de votre cabinet.',
    prix: 'Sur devis', sousPrix: 'Étude offerte', miseEnServiceHT: null, mensuelHT: null, conseille: false,
    titreListe: 'Exemples :', inclus: [
      { label: 'Vos outils reliés', texte: 'logiciel de cabinet, agenda, messagerie et tableur' },
      { label: 'Tri des e-mails', texte: 'par métadonnées uniquement (expéditeur, objet, dossier), jamais sur leur contenu' },
      { label: 'Documents générés', texte: 'courriers types, conventions pré-remplies et récapitulatifs' },
      { label: 'Tableau de bord', texte: 'temps, facturation et encaissements' },
      { label: 'Site du cabinet', texte: 'création ou évolution selon vos besoins' },
    ], cta: 'Demander une étude',
  },
]

export const OFFRE_LANCEMENT = {
  id: 'lancement', places: 3, formule: 'cabinet' as FormuleId,
  miseEnService: '690 € HT', miseEnServiceHT: 690, miseEnServiceNormale: '1 490 € HT',
  mensuel: '190 € HT/mois', contrepartie: 'un retour d’expérience chiffré au bout de 3 mois',
}

export const formuleById = (id: string | null | undefined) => FORMULES.find((f) => f.id === id)
export const CHOIX_CONTACT = [
  { id: 'cabinet', label: 'Cabinet' },
  { id: 'cabinet-plus', label: 'Cabinet+' },
  { id: 'sur-mesure', label: 'Sur mesure' },
  { id: 'lancement', label: 'Offre de lancement — Cabinet' },
  { id: 'je-ne-sais-pas', label: 'Je ne sais pas encore' },
] as const
export const REPONSE_PRIX = 'Cabinet : 190 € HT par mois, avec 1 490 € HT de mise en service. Cabinet+ : 390 € HT par mois, avec 2 490 € HT de mise en service. Trois places de lancement proposent la mise en service de Cabinet à 690 € HT au lieu de 1 490 € HT, en échange d’un retour d’expérience chiffré au bout de 3 mois. Sur mesure : étude offerte et proposition chiffrée.'
