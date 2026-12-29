import * as React from 'react'
import * as L from '@radix-ui/react-label'
import * as C from '@radix-ui/react-checkbox'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

const field = 'w-full rounded-[2px] border border-line bg-papier px-4 text-base text-encre placeholder:text-muted transition-colors focus:border-bordeaux focus:outline-none focus:ring-2 focus:ring-bordeaux/20 aria-[invalid=true]:border-red-600'

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, ...p }, ref) => (
  <input ref={ref} className={cn(field, 'h-12', className)} {...p} />
))
Input.displayName = 'Input'

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...p }, ref) => (
  <textarea ref={ref} className={cn(field, 'min-h-[120px] py-3', className)} {...p} />
))
Textarea.displayName = 'Textarea'

const CHEVRON = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%23111827' stroke-width='2'%3E%3Cpath d='M4 6l4 4 4-4'/%3E%3C/svg%3E")`

// Liste native : la plus fiable au doigt sur mobile et pour les lecteurs d'écran.
export const NativeSelect = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(({ className, children, ...p }, ref) => (
  <select ref={ref} className={cn(field, 'h-12 appearance-none bg-[length:16px] bg-[position:right_1rem_center] bg-no-repeat pr-10', className)} style={{ backgroundImage: CHEVRON }} {...p}>
    {children}
  </select>
))
NativeSelect.displayName = 'NativeSelect'

export const Label = React.forwardRef<React.ElementRef<typeof L.Root>, React.ComponentPropsWithoutRef<typeof L.Root>>(({ className, ...p }, ref) => (
  <L.Root ref={ref} className={cn('mb-1.5 block text-sm font-medium text-encre', className)} {...p} />
))
Label.displayName = 'Label'

export const Checkbox = React.forwardRef<React.ElementRef<typeof C.Root>, React.ComponentPropsWithoutRef<typeof C.Root>>(({ className, ...p }, ref) => (
  <C.Root
    ref={ref}
    className={cn('mt-0.5 grid size-6 shrink-0 place-items-center rounded-[2px] border border-muted bg-papier data-[state=checked]:border-bordeaux data-[state=checked]:bg-bordeaux aria-[invalid=true]:border-red-600', className)}
    {...p}
  >
    <C.Indicator><Check className="size-4 text-white" strokeWidth={3} aria-hidden /></C.Indicator>
  </C.Root>
))
Checkbox.displayName = 'Checkbox'

export function FieldError({ id, children }: { id: string; children?: React.ReactNode }) {
  if (!children) return null
  return <p id={id} className="mt-1.5 text-sm font-medium text-red-700">{children}</p>
}
