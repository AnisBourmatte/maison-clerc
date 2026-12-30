import * as React from 'react'
import * as A from '@radix-ui/react-accordion'
import { Plus } from 'lucide-react'
import { cn } from '@/lib/utils'

export const Accordion = A.Root

export const AccordionItem = React.forwardRef<React.ElementRef<typeof A.Item>, React.ComponentPropsWithoutRef<typeof A.Item>>(
  ({ className, ...props }, ref) => <A.Item ref={ref} className={cn('border-b border-line', className)} {...props} />,
)
AccordionItem.displayName = 'AccordionItem'

export const AccordionTrigger = React.forwardRef<React.ElementRef<typeof A.Trigger>, React.ComponentPropsWithoutRef<typeof A.Trigger>>(
  ({ className, children, ...props }, ref) => (
    <A.Header className="flex">
      <A.Trigger
        ref={ref}
        className={cn(
          'group flex flex-1 items-center justify-between gap-4 py-5 text-left font-display text-base font-semibold md:text-lg',
          className,
        )}
        {...props}
      >
        {children}
        <span className="grid size-8 shrink-0 place-items-center rounded-[2px] border border-line transition-transform duration-200 group-data-[state=open]:rotate-45 group-data-[state=open]:border-bordeaux group-data-[state=open]:text-bordeaux">
          <Plus className="size-4" aria-hidden />
        </span>
      </A.Trigger>
    </A.Header>
  ),
)
AccordionTrigger.displayName = 'AccordionTrigger'

export const AccordionContent = React.forwardRef<React.ElementRef<typeof A.Content>, React.ComponentPropsWithoutRef<typeof A.Content>>(
  ({ className, children, ...props }, ref) => (
    <A.Content ref={ref} className="overflow-hidden data-[state=closed]:animate-acc-up data-[state=open]:animate-acc-down" {...props}>
      <div className={cn('pb-5 pr-12 leading-relaxed text-muted', className)}>{children}</div>
    </A.Content>
  ),
)
AccordionContent.displayName = 'AccordionContent'
