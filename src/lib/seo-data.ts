export type PageSeo = { path: string; title: string; description: string; priority?: number }
export const SEO_PAGES: PageSeo[] = [
  { path: '/', priority: 1, title: 'Maison Clerc — Vos dossiers avancent. Même pendant l’audience.', description: 'Maison Clerc automatise le travail administratif des cabinets d’avocats : provisions et honoraires relancés, pièces réclamées, conventions envoyées. En service en 2 semaines, sans changer vos outils.' },
  { path: '/offres', priority: .9, title: 'Formules et prix pour cabinets d’avocats — Maison Clerc', description: 'Cabinet à 190 € HT/mois, Cabinet+ à 390 € HT/mois, Sur mesure sur étude offerte. Automatisation administrative pour cabinets d’avocats.' },
  { path: '/test', priority: .8, title: 'Quelle formule pour votre cabinet ? Test en 2 minutes — Maison Clerc', description: 'Évaluez vos besoins de relance des provisions, suivi des pièces, accueil des demandes et pilotage du temps.' },
  { path: '/calculateur', priority: .9, title: 'Calculateur d’heures facturables perdues — Maison Clerc', description: 'Estimez le temps administratif qui pourrait être rendu à votre cabinet et indiquez les provisions et honoraires en retard.' },
  { path: '/domaines/droit-de-la-famille', priority: .8, title: 'Automatisation administrative en droit de la famille — Maison Clerc', description: 'Suivi des pièces de divorce, provisions échelonnées et échanges administratifs pour les cabinets en droit de la famille.' },
  { path: '/domaines/droit-du-travail', priority: .8, title: 'Automatisation administrative en droit du travail — Maison Clerc', description: 'Suivi des pièces prud’homales, échéances administratives et honoraires pour les cabinets en droit du travail.' },
  { path: '/domaines/droit-immobilier', priority: .8, title: 'Automatisation en droit immobilier et construction — Maison Clerc', description: 'Suivi des diagnostics, actes, expertises et provisions pour les cabinets en droit immobilier et construction.' },
  { path: '/domaines/dommage-corporel', priority: .8, title: 'Automatisation administrative en dommage corporel — Maison Clerc', description: 'Suivi administratif de dossiers longs et de pièces médicales sans lecture de leur contenu.' },
  { path: '/domaines/droit-penal', priority: .8, title: 'Automatisation administrative en droit pénal — Maison Clerc', description: 'Accueil des premières demandes et suivi administratif pour les cabinets en droit pénal, selon les règles de l’avocat.' },
  { path: '/domaines/droit-des-affaires', priority: .8, title: 'Automatisation pour le droit des affaires — Maison Clerc', description: 'Suivi des conventions, du temps passé et des rapports clients pour les cabinets en droit des affaires.' },
  { path: '/methode', priority: .7, title: 'Notre méthode — Maison Clerc', description: 'Appel de 30 minutes, étude offerte, proposition sous 48 heures et mise en service en deux semaines, avec une semaine de test.' },
  { path: '/a-propos', priority: .6, title: 'À propos de Maison Clerc', description: 'Maison Clerc, le clerc numérique du cabinet : des automatisations administratives définies avec l’avocat.' },
  { path: '/contact', priority: .9, title: 'Contact — Maison Clerc', description: 'Échangez avec Maison Clerc au sujet de l’automatisation administrative de votre cabinet d’avocats.' },
  { path: '/mentions-legales', priority: .2, title: 'Mentions légales — Maison Clerc', description: 'Mentions légales du site Maison Clerc.' },
  { path: '/confidentialite', priority: .2, title: 'Confidentialité — Maison Clerc', description: 'Politique de confidentialité et traitement des données par Maison Clerc.' },
  { path: '/cgv', priority: .2, title: 'Conditions générales de vente — Maison Clerc', description: 'Conditions des prestations d’automatisation administrative de Maison Clerc.' },
]
export const seoFor = (path: string) => SEO_PAGES.find((p) => p.path === path)
