'use client'

import { useRouter } from 'next/navigation'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { markSchema, type MarkData, markTypes } from '@/lib/schemas/intake'
import { useIntakeForm } from '@/lib/contexts/intake-form-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { RadioCard } from '@/components/ui/radio-card'
import { FileUpload } from '@/components/ui/file-upload'
import { FormError } from '@/components/ui/form-error'
import { ProgressIndicator } from '@/components/intake/progress-indicator'
import { ArrowRight, ArrowLeft, Save } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function MarkInformationPage() {
  const router = useRouter()
  const { data, updateData, nextStep, prevStep, saveDraft } = useIntakeForm()
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const {
    register,
    handleSubmit,
    watch,
    control,
    formState: { errors },
    setValue,
  } = useForm<MarkData>({
    resolver: zodResolver(markSchema),
    mode: 'onChange',
    defaultValues: data.mark || { markType: undefined },
  })

  const markType = watch('markType')

  useEffect(() => {
    if (data.mark) {
      Object.entries(data.mark).forEach(([key, value]) => {
        setValue(key as keyof MarkData, value as string)
      })
    }
  }, [data.mark, setValue])

  const onSubmit = (formData: MarkData) => {
    updateData('mark', formData)
    nextStep()
    router.push('/intake/goods-services')
  }

  const handleBack = () => {
    prevStep()
    router.push('/intake/contact')
  }

  const handleSaveAndExit = () => {
    saveDraft()
    router.push('/')
  }

  const handleFileSelect = (file: File | null) => {
    setSelectedFile(file)
    if (file) {
      setValue('markImageUrl', file.name)
    } else {
      setValue('markImageUrl', undefined)
    }
  }

  return (
    <div>
      <ProgressIndicator currentStep={2} onStepClick={(step) => router.push(`/intake/${['contact', 'mark', 'goods-services', 'use-basis', 'review'][step - 1]}`)} />

      <div className="mx-auto max-w-2xl px-6 py-12">
        <div className="mb-8">
          <h1 className="mb-3 text-3xl font-bold text-gray-900">Mark Information</h1>
          <p className="text-base text-gray-600">
            Define the trademark you want to protect. Choose the type that best describes your mark.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Mark Type Selection */}
          <div>
            <Label required className="mb-4 block">
              Mark Type
            </Label>
            <div className="space-y-4">
              {markTypes.map((type) => (
                <RadioCard
                  key={type.value}
                  label={type.label}
                  description={type.description}
                  example={type.example}
                  badge={type.value === 'standard' ? 'Most Common' : undefined}
                  value={type.value}
                  {...register('markType')}
                />
              ))}
            </div>
            <FormError message={errors.markType?.message} />
          </div>

          {/* Conditional Fields Based on Mark Type */}
          {markType === 'standard' && (
            <div>
              <Label htmlFor="markText" required>
                Mark Text
              </Label>
              <Input
                id="markText"
                type="text"
                placeholder="Enter your mark text (e.g., ACME)"
                maxLength={100}
                error={!!errors.markText}
                {...register('markText', { required: markType === 'standard' })}
              />
              <div className="mt-1.5 flex items-center justify-between text-sm">
                <span className="text-gray-500">Text only, no special formatting</span>
                <span className="text-gray-400">
                  {watch('markText')?.length || 0} / 100
                </span>
              </div>
              <FormError message={errors.markText?.message} />
            </div>
          )}

          {(markType === 'stylized' || markType === 'sound' || markType === 'other') && (
            <>
              {/* File Upload */}
              <div>
                <Label required>
                  {markType === 'sound' ? 'Sound File' : 'Mark Image'}
                </Label>
                <Controller
                  name="markImageUrl"
                  control={control}
                  rules={{ required: true }}
                  render={() => (
                    <FileUpload
                      accept={markType === 'sound' ? 'audio/*' : 'image/jpeg,image/png,image/svg+xml'}
                      maxSize={markType === 'sound' ? 10 : 5}
                      onFileSelect={handleFileSelect}
                      value={selectedFile}
                      error={errors.markImageUrl?.message}
                    />
                  )}
                />
                <FormError message={errors.markImageUrl?.message} />
                {markType === 'stylized' && (
                  <p className="mt-2 text-sm text-gray-500">
                    Upload a clear image of your logo or stylized mark. Accepted formats: JPG, PNG, SVG
                  </p>
                )}
              </div>

              {/* Mark Description */}
              <div>
                <Label htmlFor="markDescription" required>
                  Mark Description
                </Label>
                <Textarea
                  id="markDescription"
                  placeholder="Describe the mark for USPTO records..."
                  maxLength={500}
                  error={!!errors.markDescription}
                  {...register('markDescription', { required: markType !== 'standard' })}
                />
                <div className="mt-1.5 flex items-center justify-between text-sm">
                  <span className="text-gray-500">
                    Provide a detailed description of the visual elements, colors, and design
                  </span>
                  <span className="text-gray-400">
                    {watch('markDescription')?.length || 0} / 500
                  </span>
                </div>
                <FormError message={errors.markDescription?.message} />
              </div>
            </>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between border-t border-gray-200 pt-8">
            <div className="flex gap-3">
              <Button type="button" variant="secondary" onClick={handleBack}>
                <ArrowLeft className="mr-2 h-5 w-5" />
                Back
              </Button>
              <Button type="button" variant="ghost" onClick={handleSaveAndExit}>
                <Save className="mr-2 h-5 w-5" />
                Save & Exit
              </Button>
            </div>

            <Button type="submit" size="lg">
              Continue to Goods & Services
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
              <h3 className="text-sm font-semibold text-blue-900">Choosing the right mark type</h3>
              <p className="mt-1 text-sm text-blue-700">
                Most applicants choose Standard Character Mark for text-only trademarks. Choose
                Stylized/Design if your logo includes specific fonts, colors, or graphics that are
                essential to your brand identity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

