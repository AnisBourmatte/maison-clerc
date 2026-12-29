import * as React from 'react'
import * as S from '@radix-ui/react-slider'
import { cn } from '@/lib/utils'

export const Slider = React.forwardRef<React.ElementRef<typeof S.Root>, React.ComponentPropsWithoutRef<typeof S.Root>>(
  ({ className, ...props }, ref) => (
    <S.Root ref={ref} className={cn('relative flex h-8 w-full touch-none select-none items-center', className)} {...props}>
      <S.Track className="relative h-1.5 w-full grow overflow-hidden rounded-[2px] bg-line">
        <S.Range className="absolute h-full bg-bordeaux" />
      </S.Track>
      <S.Thumb
        aria-label={props['aria-label']}
        className="block size-6 rounded-[2px] border border-bordeaux bg-papier shadow-soft transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordeaux"
      />
    </S.Root>
  ),
)
Slider.displayName = 'Slider'
