import { LOGO_H, LOGO_S } from './logo-paths'
import { cn } from '@/lib/utils'

const INK = { dark: 'fill-ivoire', light: 'fill-encre' } as const
const RULE = { dark: 'stroke-bordeaux-soft', light: 'stroke-bordeaux' } as const

/**
 * Mot-symbole « Maison Clerc » en Cormorant Garamond vectorisé.
 * horizontal : une ligne en capitales espacées (menu) ; empile : « MAISON », filet bordeaux, « CLERC ».
 * tone : 'dark' sur fond sombre, 'light' sur fond clair.
 */
export function Logo({
  tone = 'light',
  variant = 'horizontal',
  className,
}: {
  tone?: 'dark' | 'light'
  variant?: 'horizontal' | 'empile'
  className?: string
}) {
  const ink = INK[tone]
  if (variant === 'empile') {
    return (
      <svg viewBox={LOGO_S.viewBox} className={cn('h-14 w-auto', className)} role="img" aria-label="Maison Clerc">
        <g className={ink}>
          {LOGO_S.maison.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        <line x1={LOGO_S.rule.x1} x2={LOGO_S.rule.x2} y1={LOGO_S.rule.y} y2={LOGO_S.rule.y} className={RULE[tone]} strokeWidth={14} />
        <g className={ink}>
          {LOGO_S.clerc.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
      </svg>
    )
  }
  return (
    <svg viewBox={LOGO_H.viewBox} className={cn('h-[18px] w-auto', className)} role="img" aria-label="Maison Clerc">
      <g className={ink}>
        {LOGO_H.paths.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </svg>
  )
}
