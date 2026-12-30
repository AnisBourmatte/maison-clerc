/** Couleur lue dans une variable CSS de canaux RVB, compatible avec les modificateurs d'opacité (bg-bordeaux/20). */
const tok = (name) => `rgb(var(--${name}) / <alpha-value>)`

/** @type {import('tailwindcss').Config} */
// Direction artistique « Bordeaux Palais » : ivoire, encre chaude, bordeaux de la robe. Pas de dégradé ni de lueur.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: { center: true, padding: { DEFAULT: '1.25rem', md: '2.5rem' }, screens: { '2xl': '1200px' } },
    extend: {
      // Valeurs dans src/index.css (:root, jetons primitifs en canaux RVB).
      colors: {
        /** Fond de page */
        ivoire: tok('ivoire'),
        /** Cartes et surfaces posées sur l'ivoire */
        papier: tok('papier'),
        /** Sections alternées, un ton plus soutenu que l'ivoire */
        creme: tok('creme'),
        /** Texte principal */
        encre: tok('encre'),
        /** Sections sombres */
        noir: tok('noir'),
        'noir-2': tok('noir-2'),
        bordeaux: {
          DEFAULT: tok('bordeaux'),
          deep: tok('bordeaux-deep'),
          light: tok('bordeaux-light'),
          darker: tok('bordeaux-darker'),
          /** Bordeaux lisible sur fond sombre */
          soft: tok('bordeaux-soft'),
          /** Fond teinté très clair (survol, sélection) */
          pale: tok('bordeaux-pale'),
        },
        /** Validation (« signé », « payé ») */
        signe: tok('signe'),
        muted: tok('muted'),
        'muted-dark': tok('muted-dark'),
        line: tok('line'),
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgb(var(--encre) / 0.04), 0 12px 32px -20px rgb(var(--encre) / 0.18)',
        lift: '0 1px 2px rgb(var(--encre) / 0.05), 0 28px 60px -30px rgb(var(--bordeaux-deep) / 0.30)',
      },
      keyframes: {
        'acc-down': { from: { height: '0' }, to: { height: 'var(--radix-accordion-content-height)' } },
        'acc-up': { from: { height: 'var(--radix-accordion-content-height)' }, to: { height: '0' } },
      },
      animation: {
        'acc-down': 'acc-down 0.2s ease-out',
        'acc-up': 'acc-up 0.2s ease-out',
      },
    },
  },
  plugins: [],
}
