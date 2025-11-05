'use client'

import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { contactSchema, type ContactData, entityTypes } from '@/lib/schemas/intake'
import { useIntakeForm } from '@/lib/contexts/intake-form-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'
import { FormError } from '@/components/ui/form-error'
import { ProgressIndicator } from '@/components/intake/progress-indicator'
import { ArrowRight, Save } from 'lucide-react'
import { useEffect } from 'react'

export default function ContactInformationPage() {
  const router = useRouter()
  const { data, updateData, nextStep, saveDraft } = useIntakeForm()

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    setValue,
  } = useForm<ContactData>({
    resolver: zodResolver(contactSchema),
    mode: 'onBlur',
    defaultValues: data.contact || {},
  })

  // Load saved data if it exists
  useEffect(() => {
    if (data.contact) {
      Object.entries(data.contact).forEach(([key, value]) => {
        setValue(key as keyof ContactData, value as string)
      })
    }
  }, [data.contact, setValue])

  const onSubmit = (formData: ContactData) => {
    updateData('contact', formData)
    nextStep()
    router.push('/intake/mark')
  }

  const handleSaveAndExit = () => {
    saveDraft()
    router.push('/')
  }

  return (
    <div>
      <ProgressIndicator currentStep={1} />

      <div className="mx-auto max-w-2xl px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-3 text-3xl font-bold text-gray-900">Contact Information</h1>
          <p className="text-base text-gray-600">
            Let&apos;s start with some basic information about you and your business. All fields
            marked with * are required.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Full Name */}
          <div>
            <Label htmlFor="fullName" required>
              Full Name
            </Label>
            <Input
              id="fullName"
              type="text"
              placeholder="John Doe"
              error={!!errors.fullName}
              {...register('fullName')}
            />
            <FormError message={errors.fullName?.message} />
          </div>

          {/* Email */}
          <div>
            <Label htmlFor="email" required>
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="john@example.com"
              error={!!errors.email}
              {...register('email')}
            />
            <FormError message={errors.email?.message} />
            <p className="mt-1.5 text-sm text-gray-500">
              We&apos;ll send your application updates to this email
            </p>
          </div>

          {/* Phone */}
          <div>
            <Label htmlFor="phone" optional>
              Phone Number
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="(555) 123-4567"
              error={!!errors.phone}
              {...register('phone')}
            />
            <FormError message={errors.phone?.message} />
          </div>

          {/* Business Name */}
          <div>
            <Label htmlFor="businessName" required>
              Business Name
            </Label>
            <Input
              id="businessName"
              type="text"
              placeholder="ACME Corporation"
              error={!!errors.businessName}
              {...register('businessName')}
            />
            <FormError message={errors.businessName?.message} />
            <p className="mt-1.5 text-sm text-gray-500">
              Legal name of your business or your name if sole proprietor
            </p>
          </div>

          {/* Entity Type */}
          <div>
            <Label htmlFor="entityType" required>
              Business Entity Type
            </Label>
            <Select id="entityType" error={!!errors.entityType} {...register('entityType')}>
              <option value="">Select entity type...</option>
              {entityTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </Select>
            <FormError message={errors.entityType?.message} />
          </div>

          {/* Address */}
          <div>
            <Label htmlFor="address" required>
              Business Address
            </Label>
            <Input
              id="address"
              type="text"
              placeholder="123 Main St, City, State 12345"
              error={!!errors.address}
              {...register('address')}
            />
            <FormError message={errors.address?.message} />
            <p className="mt-1.5 text-sm text-gray-500">
              Full address where official correspondence should be sent
            </p>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between border-t border-gray-200 pt-8">
            <Button type="button" variant="ghost" onClick={handleSaveAndExit}>
              <Save className="mr-2 h-5 w-5" />
              Save & Continue Later
            </Button>

            <Button type="submit" size="lg" disabled={!isValid}>
              Continue to Mark Information
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </form>

        {/* Info Box */}
        <div className="mt-8 rounded-lg border border-blue-200 bg-blue-50 p-4">
          <div className="flex gap-3">
            <div className="flex-shrink-0">
              <svg
                className="h-5 w-5 text-blue-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-blue-900">Your progress is saved</h3>
              <p className="mt-1 text-sm text-blue-700">
                You can close this page and return later. Your information is automatically saved
                as you type.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


