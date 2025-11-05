import * as React from 'react'
import { cn } from '@/lib/utils'

interface RadioCardProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  description: string
  example?: string
  badge?: string
}

export const RadioCard = React.forwardRef<HTMLInputElement, RadioCardProps>(
  ({ label, description, example, badge, className, ...props }, ref) => {
    return (
      <label
        className={cn(
          'group relative flex cursor-pointer items-start gap-4 rounded-md border-2 border-gray-200 p-5 transition-all hover:border-gray-300',
          'has-[:checked]:border-primary-600 has-[:checked]:bg-primary-50',
          className
        )}
      >
        <input
          type="radio"
          ref={ref}
          className="mt-0.5 h-5 w-5 flex-shrink-0 cursor-pointer border-gray-300 text-primary-600 focus:ring-2 focus:ring-primary-500 focus:ring-offset-0"
          {...props}
        />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-gray-900">{label}</span>
            {badge && (
              <span className="rounded-full bg-success-100 px-2 py-0.5 text-xs font-semibold text-success-700">
                {badge}
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-gray-600">{description}</p>
          {example && <p className="mt-1 text-xs italic text-gray-500">{example}</p>}
        </div>
      </label>
    )
  }
)

RadioCard.displayName = 'RadioCard'


