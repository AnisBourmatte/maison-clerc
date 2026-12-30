import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  // Survol : légère montée et ombre, la flèche finale avance ; appui : le bouton redescend (retour tactile).
  'bouton inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[2px] font-medium tracking-[0.02em] transition-[color,background-color,border-color,box-shadow,transform] duration-200 ease-out hover:shadow-soft motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary: 'bg-bordeaux text-ivoire hover:bg-bordeaux-deep',
        dark: 'bg-encre text-ivoire hover:bg-noir-2',
        outline: 'border border-encre/25 bg-transparent text-encre hover:border-bordeaux hover:text-bordeaux',
        'outline-dark': 'border border-white/30 bg-transparent text-ivoire hover:border-bordeaux-soft hover:text-bordeaux-soft',
        soft: 'border border-line bg-papier text-encre hover:border-bordeaux hover:text-bordeaux',
        ghost: 'text-encre hover:bg-encre/5',
        white: 'bg-ivoire text-encre hover:bg-papier',
      },
      size: {
        sm: 'h-10 px-4 text-sm',
        md: 'h-12 px-6 text-[15px]',
        lg: 'h-14 px-7 text-base',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild, ...props }, ref) => {
  const Comp = asChild ? Slot : 'button'
  return <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
})
Button.displayName = 'Button'
export { buttonVariants }
