'use client'

import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { goodsServicesSchema, type GoodsServicesData } from '@/lib/schemas/intake'
import { useIntakeForm } from '@/lib/contexts/intake-form-context'
import { trademarkClasses } from '@/lib/data/trademark-classes'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { FormError } from '@/components/ui/form-error'
import { ProgressIndicator } from '@/components/intake/progress-indicator'
import { ArrowRight, ArrowLeft, Save, Search, ChevronDown, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

export default function GoodsServicesPage() {
  const router = useRouter()
  const { data, updateData, nextStep, prevStep, saveDraft } = useIntakeForm()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedClasses, setSelectedClasses] = useState<number[]>([])
  const [expandedClasses, setExpandedClasses] = useState<number[]>([])
  const [descriptions, setDescriptions] = useState<Record<number, string>>({})

  const {
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<GoodsServicesData>({
    resolver: zodResolver(goodsServicesSchema),
    mode: 'onChange',
    defaultValues: data.goodsServices || { selectedClasses: [], descriptions: {} },
  })

  useEffect(() => {
    if (data.goodsServices) {
      setSelectedClasses(data.goodsServices.selectedClasses || [])
      setDescriptions(data.goodsServices.descriptions || {})
    }
  }, [data.goodsServices])

  useEffect(() => {
    setValue('selectedClasses', selectedClasses)
    setValue('descriptions', descriptions)
  }, [selectedClasses, descriptions, setValue])

  const filteredClasses = trademarkClasses.filter(
    (cls) =>
      searchQuery === '' ||
      cls.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cls.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cls.examples.some((ex) => ex.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  const goodsClasses = filteredClasses.filter((cls) => cls.category === 'goods')
  const servicesClasses = filteredClasses.filter((cls) => cls.category === 'services')

  const toggleClass = (classNumber: number) => {
    setSelectedClasses((prev) =>
      prev.includes(classNumber)
        ? prev.filter((c) => c !== classNumber)
        : [...prev, classNumber]
    )
  }

  const toggleExpanded = (classNumber: number) => {
    setExpandedClasses((prev) =>
      prev.includes(classNumber)
        ? prev.filter((c) => c !== classNumber)
        : [...prev, classNumber]
    )
  }

  const removeClass = (classNumber: number) => {
    setSelectedClasses((prev) => prev.filter((c) => c !== classNumber))
    setDescriptions((prev) => {
      const newDesc = { ...prev }
      delete newDesc[classNumber]
      return newDesc
    })
  }

  const onSubmit = (formData: GoodsServicesData) => {
    updateData('goodsServices', formData)
    nextStep()
    router.push('/intake/use-basis')
  }

  const handleBack = () => {
    prevStep()
    router.push('/intake/mark')
  }

  const handleSaveAndExit = () => {
    saveDraft()
    router.push('/')
  }

  return (
    <div>
      <ProgressIndicator currentStep={3} onStepClick={(step) => router.push(`/intake/${['contact', 'mark', 'goods-services', 'use-basis', 'review'][step - 1]}`)} />

      <div className="mx-auto max-w-3xl px-6 py-12">
        <div className="mb-8">
          <h1 className="mb-3 text-3xl font-bold text-gray-900">Goods & Services</h1>
          <p className="text-base text-gray-600">
            Select the international class(es) that best describe what you offer. You can select multiple classes.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Search */}
          <div className="sticky top-32 z-20 bg-gray-50 py-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <Input
                type="text"
                placeholder="Search classes (e.g., 'software', 'clothing', 'consulting')"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12"
              />
            </div>
          </div>

          {/* Selected Classes Summary */}
          {selectedClasses.length > 0 && (
            <div className="sticky top-56 z-20 rounded-md border border-primary-200 bg-primary-50 p-4">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-primary-900">
                  Selected Classes ({selectedClasses.length})
                </h3>
                <span className="text-xs text-primary-700">
                  ${selectedClasses.length * 250} filing fee
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedClasses.map((classNum) => {
                  const cls = trademarkClasses.find((c) => c.number === classNum)
                  return (
                    <Badge
                      key={classNum}
                      variant="primary"
                      className="flex items-center gap-1 pr-1"
                    >
                      <span>Class {classNum}</span>
                      {cls && <span className="text-xs">- {cls.title}</span>}
                      <button
                        type="button"
                        onClick={() => removeClass(classNum)}
                        className="ml-1 rounded-full hover:bg-primary-200"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  )
                })}
              </div>
            </div>
          )}

          <FormError message={errors.selectedClasses?.message as string} />

          {/* Goods Classes */}
          {goodsClasses.length > 0 && (
            <div>
              <h2 className="mb-4 text-lg font-semibold text-gray-900">Goods (Classes 1-34)</h2>
              <div className="space-y-2">
                {goodsClasses.map((cls) => (
                  <div
                    key={cls.number}
                    className={cn(
                      'overflow-hidden rounded-md border transition-all',
                      selectedClasses.includes(cls.number)
                        ? 'border-primary-300 bg-primary-50'
                        : 'border-gray-200 bg-white'
                    )}
                  >
                    <div className="flex items-start gap-3 p-4">
                      <Checkbox
                        checked={selectedClasses.includes(cls.number)}
                        onChange={() => toggleClass(cls.number)}
                      />
                      <div className="flex-1">
                        <button
                          type="button"
                          onClick={() => toggleExpanded(cls.number)}
                          className="flex w-full items-center justify-between text-left"
                        >
                          <div>
                            <span className="font-semibold text-gray-900">
                              Class {cls.number} - {cls.title}
                            </span>
                          </div>
                          <ChevronDown
                            className={cn(
                              'h-5 w-5 text-gray-400 transition-transform',
                              expandedClasses.includes(cls.number) && 'rotate-180'
                            )}
                          />
                        </button>
                        {expandedClasses.includes(cls.number) && (
                          <div className="mt-3 space-y-2 border-t border-gray-200 pt-3">
                            <p className="text-sm text-gray-600">{cls.description}</p>
                            <div>
                              <p className="text-xs font-semibold text-gray-700">Common examples:</p>
                              <ul className="mt-1 list-inside list-disc text-xs text-gray-600">
                                {cls.examples.map((ex, i) => (
                                  <li key={i}>{ex}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Services Classes */}
          {servicesClasses.length > 0 && (
            <div>
              <h2 className="mb-4 text-lg font-semibold text-gray-900">Services (Classes 35-45)</h2>
              <div className="space-y-2">
                {servicesClasses.map((cls) => (
                  <div
                    key={cls.number}
                    className={cn(
                      'overflow-hidden rounded-md border transition-all',
                      selectedClasses.includes(cls.number)
                        ? 'border-primary-300 bg-primary-50'
                        : 'border-gray-200 bg-white'
                    )}
                  >
                    <div className="flex items-start gap-3 p-4">
                      <Checkbox
                        checked={selectedClasses.includes(cls.number)}
                        onChange={() => toggleClass(cls.number)}
                      />
                      <div className="flex-1">
                        <button
                          type="button"
                          onClick={() => toggleExpanded(cls.number)}
                          className="flex w-full items-center justify-between text-left"
                        >
                          <div>
                            <span className="font-semibold text-gray-900">
                              Class {cls.number} - {cls.title}
                            </span>
                          </div>
                          <ChevronDown
                            className={cn(
                              'h-5 w-5 text-gray-400 transition-transform',
                              expandedClasses.includes(cls.number) && 'rotate-180'
                            )}
                          />
                        </button>
                        {expandedClasses.includes(cls.number) && (
                          <div className="mt-3 space-y-2 border-t border-gray-200 pt-3">
                            <p className="text-sm text-gray-600">{cls.description}</p>
                            <div>
                              <p className="text-xs font-semibold text-gray-700">Common examples:</p>
                              <ul className="mt-1 list-inside list-disc text-xs text-gray-600">
                                {cls.examples.map((ex, i) => (
                                  <li key={i}>{ex}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Descriptions for Selected Classes */}
          {selectedClasses.length > 0 && (
            <div className="border-t border-gray-200 pt-8">
              <h2 className="mb-6 text-xl font-semibold text-gray-900">
                Describe Your Goods/Services
              </h2>
              <p className="mb-6 text-sm text-gray-600">
                Provide a specific description of what you offer in each selected class.
              </p>
              <div className="space-y-6">
                {selectedClasses.map((classNum) => {
                  const cls = trademarkClasses.find((c) => c.number === classNum)
                  return (
                    <div key={classNum}>
                      <Label htmlFor={`desc-${classNum}`} required>
                        <Badge variant="primary" className="mb-2">
                          Class {classNum} - {cls?.title}
                        </Badge>
                      </Label>
                      <Textarea
                        id={`desc-${classNum}`}
                        placeholder="E.g., 'Computer software for project management' (not just 'software')"
                        value={descriptions[classNum] || ''}
                        onChange={(e) =>
                          setDescriptions((prev) => ({ ...prev, [classNum]: e.target.value }))
                        }
                        error={!!errors.descriptions?.[classNum]}
                        maxLength={500}
                      />
                      <div className="mt-1 flex justify-between text-xs text-gray-500">
                        <span>Be specific about what you're offering</span>
                        <span>{descriptions[classNum]?.length || 0} / 500</span>
                      </div>
                      <FormError message={errors.descriptions?.[classNum]?.message} />
                    </div>
                  )
                })}
              </div>
            </div>
          )}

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

            <Button type="submit" size="lg" disabled={selectedClasses.length === 0}>
              Continue to Use Basis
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
              <h3 className="text-sm font-semibold text-blue-900">Filing fees</h3>
              <p className="mt-1 text-sm text-blue-700">
                USPTO charges $250 per class. If you select multiple classes, costs will increase accordingly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


