import { PRICING } from './site'

export type CalcInputs = { avocats: number; heuresAdmin: number; taux: number; automatisable: number; provisions: number }
export const CALC_DEFAULTS: CalcInputs = { avocats: 2, heuresAdmin: 6, taux: 200, automatisable: 50, provisions: 8000 }

export function computeCalc(i: CalcInputs): { heuresMois: number; valeurMois: number; valeurAn: number; abonnementAn: number; coutPremiereAnnee: number; coutAnneesSuivantes: number; heuresPourPayer: number } {
  const heuresMois = i.avocats * i.heuresAdmin * 52 / 12 * i.automatisable / 100
  const valeurMois = heuresMois * i.taux
  const valeurAn = valeurMois * 12
  const abonnementAn = PRICING.standardMonthly * 12
  const coutPremiereAnnee = PRICING.standardSetup + abonnementAn
  const coutAnneesSuivantes = abonnementAn
  const heuresPourPayer = PRICING.standardMonthly / i.taux
  return { heuresMois, valeurMois, valeurAn, abonnementAn, coutPremiereAnnee, coutAnneesSuivantes, heuresPourPayer }
}
