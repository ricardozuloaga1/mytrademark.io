import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold transition-colors uppercase tracking-wide',
  {
    variants: {
      variant: {
        default: 'border-gray-200 bg-gray-100 text-gray-700',
        success: 'border-success-200 bg-success-100 text-success-700',
        warning: 'border-warning-200 bg-warning-100 text-warning-700',
        error: 'border-error-200 bg-error-100 text-error-700',
        info: 'border-info-200 bg-info-100 text-info-700',
        primary: 'border-primary-200 bg-primary-100 text-primary-700',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }



