export type PageSeo = { path: string; title: string; description: string; priority?: number }
export const SEO_PAGES: PageSeo[] = [
  { path: '/', priority: 1, title: 'Maison Clerc — Vos dossiers avancent. Même pendant l’audience.', description: 'Maison Clerc automatise le travail administratif des cabinets d’avocats : ouverture, pièces, information client, échéances et facturation, sur mesure et sur devis.' },
  { path: '/offres', priority: .9, title: 'Chantiers sur mesure et repères de prix — Maison Clerc', description: 'Étude offerte, proposition chiffrée sous 48 h, mise en place par chantier et accompagnement mensuel : une offre sur mesure pour cabinets d’avocats.' },
  { path: '/test', priority: .8, title: 'Quels chantiers pour votre cabinet ? Diagnostic — Maison Clerc', description: 'Évaluez vos besoins d’ouverture, de suivi des dossiers, d’encaissement et de pilotage pour repérer les chantiers utiles.' },
  { path: '/domaines/droit-de-la-famille', priority: .8, title: 'Automatisation administrative en droit de la famille — Maison Clerc', description: 'Suivi des pièces de divorce, provisions échelonnées et échanges administratifs pour les cabinets en droit de la famille.' },
  { path: '/domaines/droit-du-travail', priority: .8, title: 'Automatisation administrative en droit du travail — Maison Clerc', description: 'Suivi des pièces prud’homales, échéances administratives et honoraires pour les cabinets en droit du travail.' },
  { path: '/domaines/droit-immobilier', priority: .8, title: 'Automatisation en droit immobilier et construction — Maison Clerc', description: 'Suivi des diagnostics, actes, expertises et provisions pour les cabinets en droit immobilier et construction.' },
  { path: '/domaines/dommage-corporel', priority: .8, title: 'Automatisation administrative en dommage corporel — Maison Clerc', description: 'Suivi administratif de dossiers longs et de pièces médicales sans lecture de leur contenu.' },
  { path: '/domaines/droit-penal', priority: .8, title: 'Automatisation administrative en droit pénal — Maison Clerc', description: 'Accueil des premières demandes et suivi administratif pour les cabinets en droit pénal, selon les règles de l’avocat.' },
  { path: '/domaines/droit-des-affaires', priority: .8, title: 'Automatisation pour le droit des affaires — Maison Clerc', description: 'Suivi des conventions, du temps passé et des rapports clients pour les cabinets en droit des affaires.' },
  { path: '/methode', priority: .7, title: 'Notre méthode — Maison Clerc', description: 'Étude offerte, proposition chiffrée sous 48 heures, mise en place au forfait par chantier et accompagnement mensuel.' },
  { path: '/a-propos', priority: .6, title: 'À propos de Maison Clerc', description: 'Maison Clerc, le clerc numérique du cabinet : des automatisations administratives définies avec l’avocat.' },
  { path: '/contact', priority: .9, title: 'Contact — Maison Clerc', description: 'Échangez avec Maison Clerc au sujet de l’automatisation administrative de votre cabinet d’avocats.' },
  { path: '/mentions-legales', priority: .2, title: 'Mentions légales — Maison Clerc', description: 'Mentions légales du site Maison Clerc.' },
  { path: '/confidentialite', priority: .2, title: 'Confidentialité — Maison Clerc', description: 'Politique de confidentialité et traitement des données par Maison Clerc.' },
  { path: '/cgv', priority: .2, title: 'Conditions générales de vente — Maison Clerc', description: 'Conditions des prestations d’automatisation administrative de Maison Clerc.' },
]
export const seoFor = (path: string) => SEO_PAGES.find((p) => p.path === path)
