import * as React from 'react'
import { cn } from '@/lib/utils'

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={cn(
          'flex h-11 w-full rounded-md border border-[#e1c885]/35 bg-[#0a1e27]/80 px-3 py-2 text-sm text-[#e1c885] placeholder:text-[#e1c885]/40 transition-colors outline-none focus-visible:border-[#e1c885] focus-visible:ring-2 focus-visible:ring-[#e1c885]/30 disabled:cursor-not-allowed disabled:opacity-50',
          className,
        )}
        {...props}
      />
    )
  },
)
Input.displayName = 'Input'

export { Input }
