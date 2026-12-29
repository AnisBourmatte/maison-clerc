/** @type {import('tailwindcss').Config} */
// Direction artistique « Bordeaux Palais » : ivoire, encre chaude, bordeaux de la robe. Pas de dégradé ni de lueur.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: { center: true, padding: { DEFAULT: '1.25rem', md: '2.5rem' }, screens: { '2xl': '1200px' } },
    extend: {
      colors: {
        /** Fond de page */
        ivoire: '#F5F0E6',
        /** Cartes et surfaces posées sur l'ivoire */
        papier: '#FBF8F2',
        /** Sections alternées, un ton plus soutenu que l'ivoire */
        creme: '#ECE4D5',
        /** Texte principal */
        encre: '#1B1715',
        /** Sections sombres */
        noir: '#141110',
        'noir-2': '#1F1A18',
        bordeaux: {
          DEFAULT: '#5C1A27',
          deep: '#4A1420',
          /** Bordeaux lisible sur fond sombre */
          soft: '#C99AA2',
          /** Fond teinté très clair (survol, sélection) */
          pale: '#F1E6E3',
        },
        /** Validation (« signé », « payé ») */
        signe: '#2F6B4F',
        muted: '#5E5650',
        'muted-dark': '#B8ADA3',
        line: '#DDD3C4',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(27,23,21,0.04), 0 12px 32px -20px rgba(27,23,21,0.18)',
        lift: '0 1px 2px rgba(27,23,21,0.05), 0 28px 60px -30px rgba(74,20,32,0.30)',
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
