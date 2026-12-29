import { useEffect, useRef, useState, type ReactNode, type ElementType } from 'react'
import { cn } from '@/lib/utils'

/** Hook : passe à true quand l'élément entre dans l'écran. `once=false` repasse à false en sortie (rejouer). */
export function useInView<T extends Element>(once = true, threshold = 0.2) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true)
          if (once) io.disconnect()
        } else if (!once) setInView(false)
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [once, threshold])
  return { ref, inView }
}

/** Fondu et léger glissement à l'apparition. */
export function Reveal({
  children,
  className,
  as: Tag = 'div',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  as?: ElementType
  delay?: number
}) {
  const { ref, inView } = useInView<HTMLDivElement>(true, 0.12)
  return (
    <Tag
      ref={ref}
      className={cn('reveal', inView && 'is-visible', className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}
