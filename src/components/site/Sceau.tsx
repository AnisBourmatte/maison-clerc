import { useId } from 'react'
import { LOGO_C } from './logo-paths'
import { cn } from '@/lib/utils'

const R_TEXTE = 168
const CIRCONFERENCE = 2 * Math.PI * R_TEXTE
// « C » du monogramme, centré : hauteur de capitale ramenée à 150 unités
const ECHELLE_C = 150 / LOGO_C.cap
const X_C = 200 - (LOGO_C.w * ECHELLE_C) / 2
const Y_C = 200 + (LOGO_C.cap * ECHELLE_C) / 2

/**
 * Sceau de la maison : deux filets circulaires, la devise en capitales sur le pourtour, le « C » au centre.
 * Élément décoratif (aria-hidden) dessiné en currentColor : la couleur vient du texte parent.
 * monogramme : classe de remplissage du « C » (ex. 'fill-ivoire'), currentColor par défaut.
 */
export function Sceau({ className, monogramme }: { className?: string; monogramme?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 400 400" className={cn('h-auto w-full', className)} aria-hidden focusable="false">
      <defs>
        <path
          id={`cercle-${id}`}
          d={`M 200 ${200 - R_TEXTE} a ${R_TEXTE} ${R_TEXTE} 0 1 1 0 ${2 * R_TEXTE} a ${R_TEXTE} ${R_TEXTE} 0 1 1 0 ${-2 * R_TEXTE}`}
        />
      </defs>
      <g fill="none" stroke="currentColor">
        <circle cx="200" cy="200" r="196" strokeWidth="1" />
        <circle cx="200" cy="200" r="190" strokeWidth="0.75" opacity="0.6" />
        <circle cx="200" cy="200" r="146" strokeWidth="1" />
      </g>
      <text fill="currentColor" className="font-sans" fontSize="17" fontWeight="600">
        <textPath href={`#cercle-${id}`} textLength={CIRCONFERENCE - 12} lengthAdjust="spacing">
          MAISON CLERC · CLERC NUMÉRIQUE DES CABINETS D’AVOCATS ·
        </textPath>
      </text>
      <g
        className={monogramme ?? 'fill-current'}
        transform={`translate(${X_C.toFixed(1)} ${Y_C.toFixed(1)}) scale(${ECHELLE_C.toFixed(4)})`}
      >
        {LOGO_C.paths.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      <line x1="170" x2="230" y1={Y_C + 26} y2={Y_C + 26} stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}
