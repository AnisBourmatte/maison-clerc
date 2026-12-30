// Après `vite build` et le build serveur (dist-ssr) : une page HTML pré-rendue par route
// (texte lisible sans JavaScript ; titre, description, canonique, Open Graph uniques),
// données structurées schema.org sur l'accueil, sitemap.xml et robots.txt.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = path.resolve(import.meta.dirname, '..')
const { render, CHANTIERS, REPERES_PRIX, OFFRE_LANCEMENT } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href)
const dist = path.join(root, 'dist')
const src = fs.readFileSync(path.join(root, 'src/lib/seo-data.ts'), 'utf8')
const site = fs.readFileSync(path.join(root, 'src/lib/site.ts'), 'utf8')
const SITE_URL = (process.env.SITE_URL || site.match(/url: '([^']+)'/)[1]).replace(/\/$/, '')
const EMAIL = site.match(/email: '([^']+)'/)[1]

// Lecture des pages depuis seo-data.ts (source unique), sans dépendance de compilation.
const pages = [...src.matchAll(/\{ path: '([^']+)', priority: ([\d.]+), title: '((?:[^'\\]|\\.)*)', description: '((?:[^'\\]|\\.)*)' \}/g)]
  .map(([, p, priority, title, description]) => ({ path: p, priority, title, description }))
// Garde-fou : une page mal écrite dans seo-data.ts ne serait pas lue par l'expression ci-dessus.
const attendues = (src.match(/\{ path: '/g) || []).length
if (pages.length !== attendues) throw new Error(`seo-data.ts : ${pages.length} pages lues sur ${attendues}`)

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const base = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

const schema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Maison Clerc',
  url: SITE_URL + '/',
  logo: SITE_URL + '/logo-light.svg',
  image: SITE_URL + '/og-image.png',
  description: pages[0].description,
  email: EMAIL,
  telephone: '+33750059944',
  areaServed: { '@type': 'AdministrativeArea', name: 'Île-de-France' },
  knowsLanguage: 'fr',
  priceRange: '€€',
  serviceType: ['Suivi des provisions et honoraires', 'Suivi des pièces et conventions', 'Automatisation administrative pour cabinets d’avocats'],
  makesOffer: [
    ...CHANTIERS.map((chantier) => ({
      '@type': 'Offer',
      name: chantier.nom,
      url: SITE_URL + '/offres',
      priceSpecification: {
        '@type': 'PriceSpecification',
        minPrice: REPERES_PRIX.miseEnPlace.minHT,
        maxPrice: REPERES_PRIX.miseEnPlace.maxHT,
        priceCurrency: 'EUR',
        valueAddedTaxIncluded: false,
        description: 'Forfait de mise en place par chantier, sur devis.',
      },
    })),
    {
      '@type': 'Offer',
      name: 'Offre de lancement',
      description: `${OFFRE_LANCEMENT.titre} : ${OFFRE_LANCEMENT.texte}, contre ${OFFRE_LANCEMENT.contrepartie}.`,
      url: SITE_URL + '/offres',
      priceSpecification: {
        '@type': 'PriceSpecification',
        minPrice: REPERES_PRIX.miseEnPlace.minHT * (1 - OFFRE_LANCEMENT.remise / 100),
        maxPrice: REPERES_PRIX.miseEnPlace.maxHT * (1 - OFFRE_LANCEMENT.remise / 100),
        priceCurrency: 'EUR',
        valueAddedTaxIncluded: false,
      },
    },
  ],
}

// /offres : catalogue des chantiers sur devis, lu depuis src/data/catalogue.ts via le build serveur.
if (CHANTIERS?.length !== 9) throw new Error(`catalogue.ts : ${CHANTIERS?.length} chantiers lus, 9 attendus`)
const offerCatalog = {
  '@context': 'https://schema.org',
  '@type': 'OfferCatalog',
  name: 'Chantiers Maison Clerc',
  url: SITE_URL + '/offres',
  itemListElement: [
    ...CHANTIERS.map((chantier) => ({
      '@type': 'Offer',
      name: chantier.nom,
      description: `${chantier.promesse} Sur devis.`,
      url: SITE_URL + '/offres',
      seller: { '@type': 'ProfessionalService', name: 'Maison Clerc', url: SITE_URL + '/' },
      areaServed: { '@type': 'AdministrativeArea', name: 'Île-de-France' },
      priceSpecification: {
        '@type': 'PriceSpecification',
        minPrice: REPERES_PRIX.miseEnPlace.minHT,
        maxPrice: REPERES_PRIX.miseEnPlace.maxHT,
        priceCurrency: 'EUR',
        valueAddedTaxIncluded: false,
      },
    })),
    {
      '@type': 'Offer',
      name: 'Offre de lancement',
      description: `${OFFRE_LANCEMENT.titre} : ${OFFRE_LANCEMENT.texte}, contre ${OFFRE_LANCEMENT.contrepartie}.`,
      url: SITE_URL + '/offres',
      priceSpecification: {
        '@type': 'PriceSpecification',
        minPrice: REPERES_PRIX.miseEnPlace.minHT * (1 - OFFRE_LANCEMENT.remise / 100),
        maxPrice: REPERES_PRIX.miseEnPlace.maxHT * (1 - OFFRE_LANCEMENT.remise / 100),
        priceCurrency: 'EUR',
        valueAddedTaxIncluded: false,
      },
    },
  ],
}

function jsonLdFor(p) {
  if (p.path === '/') return schema
  if (p.path === '/offres') return offerCatalog
  if (p.path.startsWith('/domaines/')) {
    return {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: p.title.replace(/ — Maison Clerc$/, ''),
      description: p.description,
      url: SITE_URL + p.path,
      audience: { '@type': 'BusinessAudience', name: 'Cabinets d’avocats' },
      provider: { '@type': 'ProfessionalService', name: 'Maison Clerc', url: SITE_URL + '/' },
      areaServed: { '@type': 'AdministrativeArea', name: 'Île-de-France' },
    }
  }
  return null
}

for (const p of pages) {
  const url = SITE_URL + (p.path === '/' ? '/' : p.path)
  let html = base
    .replace(/<title>.*?<\/title>/, `<title>${esc(p.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(p.description)}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(p.title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(p.description)}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:image" content=")[^"]*/, `$1${SITE_URL}/og-image.png`)
    .replace('<!--schema-->', jsonLdFor(p) ? `<script type="application/ld+json">${JSON.stringify(jsonLdFor(p))}</script>` : '')
  html = html.replace('<div id="root"></div>', `<div id="root">${await render(p.path)}</div>`)
  const out = p.path === '/' ? path.join(dist, 'index.html') : path.join(dist, p.path.slice(1), 'index.html')
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, html)
}

// Page 404 (servie par la plupart des hébergeurs statiques)
const notFound = base.replace(/<title>.*?<\/title>/, '<title>Page introuvable — Maison Clerc</title>').replace('<!--schema-->', '').replace('<meta name="viewport"', '<meta name="robots" content="noindex" />\n    <meta name="viewport"')
fs.writeFileSync(path.join(dist, '404.html'), notFound.replace('<div id="root"></div>', `<div id="root">${await render('/404')}</div>`))

const today = new Date().toISOString().slice(0, 10)
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${SITE_URL}${p.path}</loc><lastmod>${today}</lastmod><priority>${p.priority}</priority></url>`).join('\n')}
</urlset>
`)


fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
console.log(`SEO : ${pages.length} pages, sitemap.xml, robots.txt, 404.html`)
