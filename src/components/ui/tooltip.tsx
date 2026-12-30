import * as React from 'react'
import * as T from '@radix-ui/react-tooltip'
import { cn } from '@/lib/utils'

export const TooltipProvider = T.Provider
export const Tooltip = T.Root
export const TooltipTrigger = T.Trigger
export const TooltipContent = React.forwardRef<React.ElementRef<typeof T.Content>, React.ComponentPropsWithoutRef<typeof T.Content>>(
  ({ className, sideOffset = 6, ...props }, ref) => (
    <T.Portal>
      <T.Content
        ref={ref}
        sideOffset={sideOffset}
        className={cn('z-50 max-w-[260px] rounded-[2px] bg-noir px-3 py-2 text-sm text-white shadow-soft', className)}
        {...props}
      />
    </T.Portal>
  ),
)
TooltipContent.displayName = 'TooltipContent'
