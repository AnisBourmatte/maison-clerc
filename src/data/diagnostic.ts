import type { ChantierId, DomaineSlug } from './catalogue'
import { CHANTIERS } from './catalogue'

export type BesoinId = 'ouverture' | 'suivi' | 'encaissement' | 'pilotage'
export const BESOINS: { id: BesoinId; nom: string }[] = [
  { id: 'ouverture', nom: 'Ouverture de dossier' },
  { id: 'suivi', nom: 'Suivi des dossiers' },
  { id: 'encaissement', nom: 'Encaissement et facturation' },
  { id: 'pilotage', nom: 'Pilotage du cabinet' },
]
export type Question = { id: string; besoin: BesoinId; texte: string; reponses: [string, string, string] }
export const QUESTIONS: Question[] = [
  { id: 'q1', besoin: 'ouverture', texte: 'Comment vérifiez-vous les conflits d’intérêts avant un premier rendez-vous ?', reponses: ['Contrôle tracé avant le rendez-vous', 'Vérification manuelle selon les dossiers', 'Contrôle difficile à systématiser'] },
  { id: 'q2', besoin: 'ouverture', texte: 'Comment suivez-vous les premières pièces et formalités d’un nouveau dossier ?', reponses: ['Parcours établi et suivi', 'Liste partagée mais suivi manuel', 'Les étapes varient et sont parfois oubliées'] },
  { id: 'q3', besoin: 'suivi', texte: 'Comment suivez-vous les pièces manquantes dans vos dossiers ?', reponses: ['Liste et relances suivies', 'Suivi dans plusieurs outils', 'Cela dépend de ma mémoire'] },
  { id: 'q4', besoin: 'suivi', texte: 'Comment informez-vous les clients des étapes administratives de leur dossier ?', reponses: ['Messages préparés et suivis', 'Réponse au cas par cas', 'Les demandes peuvent rester sans réponse'] },
  { id: 'q5', besoin: 'encaissement', texte: 'Comment suivez-vous les honoraires et provisions à encaisser ?', reponses: ['Échéances et règlements suivis', 'Rappels manuels ponctuels', 'Des sommes ou relances échappent au suivi'] },
  { id: 'q6', besoin: 'encaissement', texte: 'Comment préparez-vous la facturation du temps passé ?', reponses: ['Temps saisi et facturation préparée', 'Reprise nécessaire en fin de période', 'Le temps est souvent difficile à consolider'] },
  { id: 'q7', besoin: 'pilotage', texte: 'Avez-vous une vue à jour de l’activité et des chiffres du cabinet ?', reponses: ['Indicateurs disponibles au même endroit', 'Plusieurs sources à rapprocher', 'Pas de vue à jour'] },
  { id: 'q8', besoin: 'pilotage', texte: 'Comment suivez-vous la clôture des dossiers et leur archivage ?', reponses: ['Étapes de clôture tracées', 'Vérifications manuelles', 'Des clôtures restent en attente'] },
]
export type Scores = Record<BesoinId, number>
export function scoresParBesoin(reponses: number[]): Scores {
  const s: Scores = { ouverture: 0, suivi: 0, encaissement: 0, pilotage: 0 }
  QUESTIONS.forEach((q, i) => { s[q.besoin] += reponses[i] ?? 0 })
  return s
}
export function deuxPremiers(scores: Scores) {
  return BESOINS.map((b, i) => ({ b, i })).sort((a, b) => scores[b.b.id] - scores[a.b.id] || a.i - b.i).slice(0, 2).map((x) => x.b)
}

const CHANTIERS_PAR_BESOIN: Record<BesoinId, ChantierId[]> = {
  ouverture: ['ouverture', 'lcb-ft'],
  suivi: ['pieces', 'information', 'echeances'],
  encaissement: ['facturation', 'aide-juridictionnelle'],
  pilotage: ['pilotage', 'cloture'],
}
export function chantiersConseilles(scores: Scores, domaine?: DomaineSlug): ChantierId[] {
  const besoins = BESOINS.map((besoin, index) => ({ besoin, index, score: scores[besoin.id] }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
  if (besoins[0].score < 2) return []

  const autorise = (id: ChantierId) => {
    if (!domaine || (id !== 'lcb-ft' && id !== 'aide-juridictionnelle')) return true
    return CHANTIERS.find((chantier) => chantier.id === id)?.domaines.includes(domaine) ?? false
  }
  const selection: ChantierId[] = []
  for (const { besoin, score } of besoins) {
    if (score < 2) continue
    for (const chantier of CHANTIERS_PAR_BESOIN[besoin.id]) {
      if (autorise(chantier) && !selection.includes(chantier)) selection.push(chantier)
      if (selection.length === 3) return selection
    }
  }
  return selection
}
