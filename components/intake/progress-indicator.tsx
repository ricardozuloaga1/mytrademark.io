'use client'

import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Step {
  number: number
  label: string
}

const steps: Step[] = [
  { number: 1, label: 'Contact' },
  { number: 2, label: 'Mark' },
  { number: 3, label: 'Goods & Services' },
  { number: 4, label: 'Use Basis' },
  { number: 5, label: 'Review' },
]

interface ProgressIndicatorProps {
  currentStep: number
  onStepClick?: (step: number) => void
}

export function ProgressIndicator({ currentStep, onStepClick }: ProgressIndicatorProps) {
  return (
    <div className="sticky top-16 z-30 border-b border-gray-200 bg-white py-6">
      <div className="mx-auto max-w-4xl px-6">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const isCompleted = step.number < currentStep
            const isCurrent = step.number === currentStep
            const isClickable = step.number <= currentStep && onStepClick

            return (
              <div key={step.number} className="flex flex-1 items-center">
                {/* Step Circle */}
                <button
                  onClick={() => isClickable && onStepClick(step.number)}
                  disabled={!isClickable}
                  className={cn(
                    'group relative flex flex-col items-center',
                    isClickable && 'cursor-pointer'
                  )}
                >
                  <div
                    className={cn(
                      'z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 font-semibold transition-all',
                      isCompleted &&
                        'border-success-600 bg-success-600 text-white',
                      isCurrent &&
                        'border-primary-600 bg-primary-600 text-white shadow-md',
                      !isCompleted &&
                        !isCurrent &&
                        'border-gray-300 bg-gray-100 text-gray-500'
                    )}
                  >
                    {isCompleted ? (
                      <Check className="h-5 w-5" />
                    ) : (
                      <span className="text-sm">{step.number}</span>
                    )}
                  </div>

                  {/* Step Label */}
                  <span
                    className={cn(
                      'mt-2 text-xs font-medium transition-colors md:text-sm',
                      isCurrent && 'text-primary-600',
                      isCompleted && 'text-success-600',
                      !isCompleted && !isCurrent && 'text-gray-500'
                    )}
                  >
                    {step.label}
                  </span>
                </button>

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      'relative -mt-8 h-0.5 flex-1 transition-colors',
                      step.number < currentStep ? 'bg-success-600' : 'bg-gray-300'
                    )}
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}


