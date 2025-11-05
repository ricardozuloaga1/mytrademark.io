'use client'

import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useBasisSchema, type UseBasisData } from '@/lib/schemas/intake'
import { useIntakeForm } from '@/lib/contexts/intake-form-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioCard } from '@/components/ui/radio-card'
import { FileUpload } from '@/components/ui/file-upload'
import { FormError } from '@/components/ui/form-error'
import { ProgressIndicator } from '@/components/intake/progress-indicator'
import { ArrowRight, ArrowLeft, Save } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function UseBasisPage() {
  const router = useRouter()
  const { data, updateData, nextStep, prevStep, saveDraft } = useIntakeForm()
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    setValue,
  } = useForm<UseBasisData>({
    resolver: zodResolver(useBasisSchema),
    mode: 'onChange',
    defaultValues: data.useBasis || { basis: undefined, declarationAccepted: false },
  })

  const basis = watch('basis')
  const declarationAccepted = watch('declarationAccepted')

  useEffect(() => {
    if (data.useBasis) {
      Object.entries(data.useBasis).forEach(([key, value]) => {
        setValue(key as keyof UseBasisData, value as string | boolean)
      })
    }
  }, [data.useBasis, setValue])

  const onSubmit = (formData: UseBasisData) => {
    updateData('useBasis', formData)
    nextStep()
    router.push('/intake/review')
  }

  const handleBack = () => {
    prevStep()
    router.push('/intake/goods-services')
  }

  const handleSaveAndExit = () => {
    saveDraft()
    router.push('/')
  }

  const handleFileSelect = (file: File | null) => {
    setSelectedFile(file)
    if (file) {
      setValue('specimenUrl', file.name)
    } else {
      setValue('specimenUrl', undefined)
    }
  }

  return (
    <div>
      <ProgressIndicator currentStep={4} onStepClick={(step) => router.push(`/intake/${['contact', 'mark', 'goods-services', 'use-basis', 'review'][step - 1]}`)} />

      <div className="mx-auto max-w-2xl px-6 py-12">
        <div className="mb-8">
          <h1 className="mb-3 text-3xl font-bold text-gray-900">Use Basis</h1>
          <p className="text-base text-gray-600">
            Tell us about your use of the trademark in commerce. This determines your filing basis.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Filing Basis Selection */}
          <div>
            <Label required className="mb-4 block">
              Filing Basis
            </Label>
            <div className="space-y-4">
              <RadioCard
                label="1(a) - Use in Commerce"
                description="You are already using this mark in commerce"
                badge="Most Common"
                value="1a"
                {...register('basis')}
              />
              <RadioCard
                label="1(b) - Intent to Use"
                description="You plan to use this mark in the future"
                badge="Higher Fee"
                value="1b"
                {...register('basis')}
              />
            </div>
            <FormError message={errors.basis?.message} />
          </div>

          {/* Conditional Fields for Use in Commerce */}
          {basis === '1a' && (
            <>
              <div className="rounded-lg border border-info-200 bg-info-50 p-4">
                <h3 className="mb-2 text-sm font-semibold text-info-900">What is a specimen?</h3>
                <p className="mb-3 text-sm text-info-700">
                  A specimen shows how you use your mark in commerce. Examples include:
                </p>
                <ul className="list-inside list-disc space-y-1 text-sm text-info-700">
                  <li>Product labels or packaging</li>
                  <li>Website screenshots showing the mark</li>
                  <li>Marketing materials</li>
                  <li>Service invoices or brochures</li>
                </ul>
                <p className="mt-3 text-sm text-info-700">
                  The mark must be clearly visible in the image.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <Label htmlFor="firstUseDate" required>
                    Date of First Use Anywhere
                  </Label>
                  <Input
                    id="firstUseDate"
                    type="date"
                    max={new Date().toISOString().split('T')[0]}
                    error={!!errors.firstUseDate}
                    {...register('firstUseDate', { required: basis === '1a' })}
                  />
                  <p className="mt-1 text-xs text-gray-500">
                    First date you used this mark in any context
                  </p>
                  <FormError message={errors.firstUseDate?.message} />
                </div>

                <div>
                  <Label htmlFor="firstCommerceDate" required>
                    Date of First Use in Commerce
                  </Label>
                  <Input
                    id="firstCommerceDate"
                    type="date"
                    max={new Date().toISOString().split('T')[0]}
                    error={!!errors.firstCommerceDate}
                    {...register('firstCommerceDate', { required: basis === '1a' })}
                  />
                  <p className="mt-1 text-xs text-gray-500">
                    Date you first sold across state lines
                  </p>
                  <FormError message={errors.firstCommerceDate?.message} />
                </div>
              </div>

              <div>
                <Label required>Upload Specimen of Use</Label>
                <FileUpload
                  accept="image/jpeg,image/png,application/pdf"
                  maxSize={10}
                  onFileSelect={handleFileSelect}
                  value={selectedFile}
                  error={errors.specimenUrl?.message}
                />
                <FormError message={errors.specimenUrl?.message} />
              </div>
            </>
          )}

          {/* Intent to Use Info */}
          {basis === '1b' && (
            <div className="rounded-lg border border-warning-200 bg-warning-50 p-4">
              <h3 className="mb-2 text-sm font-semibold text-warning-900">
                Intent to Use Filing
              </h3>
              <p className="text-sm text-warning-700">
                With an Intent to Use filing, you'll need to submit a Statement of Use showing actual
                use in commerce before the trademark can be registered. Additional fees will apply at
                that time ($250 per class).
              </p>
            </div>
          )}

          {/* Declaration */}
          <div className="rounded-lg border border-gray-300 bg-gray-50 p-6">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">Declaration</h3>
            <div className="mb-6 rounded bg-white p-4 text-sm text-gray-700">
              <p className="mb-3">
                The undersigned, being hereby warned that willful false statements and the like so
                made are punishable by fine or imprisonment, or both, under 18 U.S.C. §1001, and that
                such willful false statements may jeopardize the validity of the application or any
                resulting registration, declares that:
              </p>
              <ul className="list-inside list-disc space-y-2">
                <li>
                  The applicant is the owner of the trademark/service mark sought to be registered
                </li>
                <li>
                  The mark is in use in commerce, or the applicant has a bona fide intention to use
                  the mark in commerce
                </li>
                <li>
                  To the best of the signatory's knowledge and belief, no other person has the right
                  to use the mark in commerce
                </li>
                <li>
                  All statements made of the signatory's own knowledge are true and all statements
                  made on information and belief are believed to be true
                </li>
              </ul>
            </div>

            <div className="mb-4">
              <Checkbox
                id="declarationAccepted"
                label="I declare that all information provided is true and accurate to the best of my knowledge"
                {...register('declarationAccepted')}
              />
              <FormError message={errors.declarationAccepted?.message} />
            </div>

            <div>
              <Label htmlFor="signature" required>
                Your Full Name (Electronic Signature)
              </Label>
              <Input
                id="signature"
                type="text"
                placeholder="Type your full legal name"
                error={!!errors.signature}
                {...register('signature')}
              />
              <p className="mt-1 text-xs text-gray-500">
                Typing your name constitutes an electronic signature
              </p>
              <FormError message={errors.signature?.message} />
            </div>
          </div>

          {/* Navigation */}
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

            <Button type="submit" size="lg" disabled={!declarationAccepted}>
              Review Application
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}


