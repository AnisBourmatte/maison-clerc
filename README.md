# Maison Clerc — site vitrine

React 19, TypeScript, Vite et Tailwind CSS. Maison Clerc accompagne exclusivement les cabinets d’avocats dans l’automatisation de leur travail administratif.

## Démarrer

```bash
npm install
npm run dev
npm run build
npm run preview
```

La compilation produit les pages HTML pré-rendues, le sitemap et les données structurées. Les métadonnées sont définies dans `src/lib/seo-data.ts`, les offres dans `src/data/catalogue.ts` et les domaines de pratique dans `src/data/domaines.ts`. Le domaine canonique est `https://www.maisonclerc.fr`.

## À remplacer avant la mise en ligne

| Élément | Emplacement |
|---|---|
| Adresse de réception des formulaires (`formEndpoint`) | `src/lib/site.ts` |
| Raison sociale, forme juridique, capital et SIREN | `src/pages/Legal.tsx` |
| Adresse complète du siège | `src/pages/Legal.tsx` |
| Raison sociale et adresse de l’hébergeur | `src/pages/Legal.tsx` |
| Date de mise à jour des informations juridiques | `src/pages/Legal.tsx` |

Le site présente des coordonnées publiques et le domaine Maison Clerc. La section fondateur demeure masquée tant que sa photo et son texte ne sont pas renseignés.

## Formulaires

Les formulaires de contact, calculateur et test envoient une requête POST JSON à `SITE.formEndpoint`. Le message de succès n’apparaît qu’après une réponse HTTP 2xx. Tant que l’adresse n’est pas configurée, le formulaire signale que l’envoi n’a pas abouti. Le champ caché `website` sert de protection anti-robot et n’est jamais transmis.

Les champs métier sont alignés sur `supabase/demandes.sql`. Le champ `metier` contient le domaine de pratique. Les origines utilisées sont `contact`, `calculateur` et `diagnostic`.

## Hébergement

Le site est statique dans `dist/`. Netlify, Vercel, Cloudflare Pages ou un hébergeur français peuvent le servir. Les routes publiées sont `/`, `/offres`, `/calculateur`, `/test`, `/methode`, `/a-propos`, `/contact`, `/mentions-legales`, `/confidentialite`, `/cgv` et `/domaines/<slug>`.

Pour publier dans un sous-dossier, définissez `BASE_PATH` au build (ex. `BASE_PATH=/maison-clerc/ npm run build`) : les liens, les ressources et le routeur en tiennent compte. Sans `BASE_PATH`, le site est servi à la racine.

GitHub Pages : `.github/workflows/pages.yml` construit et publie le site à chaque envoi sur `main`, dans le sous-dossier portant le nom du dépôt.

## Contenus

- Formules et tarifs : `src/data/catalogue.ts`.
- Domaines de pratique et leurs contenus : `src/data/domaines.ts`.
- Questions du test et recommandations : `src/data/diagnostic.ts`.
- Calculateur d’heures facturables perdues : `src/lib/calc.ts`.
- Référencement : `src/lib/seo-data.ts` et `scripts/seo.mjs`.

## Confidentialité

Le site n’active pas de mesure d’audience. Les formulaires ne transmettent des demandes qu’à l’endpoint configuré. La politique de confidentialité et le contrat de sous-traitance doivent correspondre aux outils réellement employés.
