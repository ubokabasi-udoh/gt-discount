import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 outline-none focus-visible:ring-2 focus-visible:ring-[#e1c885]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f2c38] cursor-pointer',
  {
    variants: {
      variant: {
        default:
          'bg-[#e1c885] text-[#0a1e27] hover:bg-[#ebd79e] active:scale-[0.99] shadow-sm',
        outline:
          'border border-[#e1c885]/40 bg-transparent text-[#e1c885] hover:bg-[#e1c885]/10',
        ghost: 'text-[#e1c885] hover:bg-[#e1c885]/10',
      },
      size: {
        default: 'h-10 px-6 py-2',
        sm: 'h-8 px-4 text-xs',
        lg: 'h-12 px-8 text-base',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    )
  },
)
Button.displayName = 'Button'

export { Button }
