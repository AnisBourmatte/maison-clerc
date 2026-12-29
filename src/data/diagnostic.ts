import type { FormuleId } from './catalogue'

export type BesoinId = 'relances' | 'dossiers' | 'accueil' | 'pilotage'
export const BESOINS: { id: BesoinId; nom: string }[] = [
  { id: 'relances', nom: 'Provisions et honoraires' },
  { id: 'dossiers', nom: 'Pièces et conventions' },
  { id: 'accueil', nom: 'Nouvelles demandes' },
  { id: 'pilotage', nom: 'Temps et chiffres' },
]
export type Question = { id: string; besoin: BesoinId; texte: string; reponses: [string, string, string] }
export const QUESTIONS: Question[] = [
  { id: 'q1', besoin: 'relances', texte: 'Comment suivez-vous les provisions sur honoraires échues ?', reponses: ['Rappels systématiques', 'Au cas par cas', 'Souvent trop tard'] },
  { id: 'q2', besoin: 'relances', texte: 'Les honoraires impayés sont-ils relancés à intervalles réguliers ?', reponses: ['Oui, automatiquement', 'Avec un rappel manuel', 'Pas toujours'] },
  { id: 'q3', besoin: 'dossiers', texte: 'Comment suivez-vous les pièces manquantes dans vos dossiers ?', reponses: ['Liste et relances suivies', 'Suivi dans plusieurs outils', 'Cela dépend de ma mémoire'] },
  { id: 'q4', besoin: 'dossiers', texte: 'Les conventions d’honoraires sont-elles envoyées et suivies jusqu’à signature ?', reponses: ['Toujours', 'La plupart du temps', 'Pas systématiquement'] },
  { id: 'q5', besoin: 'accueil', texte: 'Que se passe-t-il lorsqu’une nouvelle demande arrive pendant une audience ?', reponses: ['Réponse et rendez-vous organisés', 'Je réponds dès que possible', 'La demande peut attendre'] },
  { id: 'q6', besoin: 'accueil', texte: 'L’accueil d’un nouveau client et la liste de ses premières pièces sont-ils standardisés ?', reponses: ['Oui, clairement', 'En partie', 'Non'] },
  { id: 'q7', besoin: 'pilotage', texte: 'Le temps passé est-il saisi et prêt à être facturé sans reprise ?', reponses: ['Oui, régulièrement', 'Parfois en retard', 'Difficilement'] },
  { id: 'q8', besoin: 'pilotage', texte: 'Avez-vous une vue à jour des provisions dues, pièces manquantes et conventions signées ?', reponses: ['Oui, en un endroit', 'En recoupant plusieurs listes', 'Non'] },
]
export type Scores = Record<BesoinId, number>
export function scoresParBesoin(reponses: number[]): Scores {
  const s: Scores = { relances: 0, dossiers: 0, accueil: 0, pilotage: 0 }
  QUESTIONS.forEach((q, i) => { s[q.besoin] += reponses[i] ?? 0 })
  return s
}
export function deuxPremiers(scores: Scores) {
  return BESOINS.map((b, i) => ({ b, i })).sort((a, b) => scores[b.b.id] - scores[a.b.id] || a.i - b.i).slice(0, 2).map((x) => x.b)
}
export function formuleConseillee(s: Scores): FormuleId | null {
  if (s.accueil >= 3 || s.pilotage >= 3 || (s.dossiers >= 3 && s.relances >= 3)) return 'sur-mesure'
  if (s.accueil >= 2 || s.pilotage >= 2) return 'cabinet-plus'
  if (s.relances >= 2 || s.dossiers >= 2) return 'cabinet'
  return null
}
