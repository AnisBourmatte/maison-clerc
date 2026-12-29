// Coordonnées et liens du site. Une valeur vide ou contenant « [ » est masquée (voir `isSet`).
export const SITE = {
  name: 'Maison Clerc',
  url: 'https://www.maisonclerc.fr',
  email: 'contact@maisonclerc.fr',
  phoneDisplay: '07 50 05 99 44',
  phoneHref: 'tel:+33750059944',
  calendly: '',
  zone: 'Île-de-France sur place, toute la France en visio',
  formEndpoint: '',
  fondateur: { photo: '', photoAlt: 'Anis Bourmatte, fondateur de Maison Clerc', texte: '' },
}

export const isSet = (v: string | undefined | null): v is string => !!v && v.trim() !== '' && !v.includes('[')

export const PRICING = { standardSetup: 1490, standardMonthly: 190, pilotSetup: 690 }
