import * as React from 'react'
import { cn } from '@/lib/utils'

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean
  optional?: boolean
}

const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, children, required, optional, ...props }, ref) => {
    return (
      <label
        ref={ref}
        className={cn(
          'block text-sm font-medium text-gray-700 mb-2',
          'peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
          className
        )}
        {...props}
      >
        <span className="flex items-center justify-between">
          <span>
            {children}
            {required && <span className="ml-1 text-error-600">*</span>}
          </span>
          {optional && <span className="text-gray-500 font-normal italic">(optional)</span>}
        </span>
      </label>
    )
  }
)
Label.displayName = 'Label'

export { Label }



