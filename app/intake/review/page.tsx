'use client'

import { useRouter } from 'next/navigation'
import { useIntakeForm } from '@/lib/contexts/intake-form-context'
import { trademarkClasses } from '@/lib/data/trademark-classes'
import { entityTypes } from '@/lib/schemas/intake'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { ProgressIndicator } from '@/components/intake/progress-indicator'
import { ArrowRight, ArrowLeft, Edit, Save, CheckCircle } from 'lucide-react'
import { useState } from 'react'
import { formatCurrency } from '@/lib/utils'

export default function ReviewPage() {
  const router = useRouter()
  const { data, prevStep } = useIntakeForm()
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [privacyAccepted, setPrivacyAccepted] = useState(false)
  const [authorizationAccepted, setAuthorizationAccepted] = useState(false)
  const [feesUnderstood, setFeesUnderstood] = useState(false)

  const selectedClasses = data.goodsServices?.selectedClasses || []
  const usptoFilingFee = selectedClasses.length * 250
  const attorneyFee = 299 // Example attorney fee
  const totalFee = usptoFilingFee + attorneyFee

  const canProceed = termsAccepted && privacyAccepted && authorizationAccepted && feesUnderstood

  const handleEdit = (step: number) => {
    const routes = ['/intake/contact', '/intake/mark', '/intake/goods-services', '/intake/use-basis']
    router.push(routes[step - 1])
  }

  const handleBack = () => {
    prevStep()
    router.push('/intake/use-basis')
  }

  const handleProceed = () => {
    // This will eventually go to payment
    router.push('/payment')
  }

  const entityTypeLabel =
    entityTypes.find((t) => t.value === data.contact?.entityType)?.label || data.contact?.entityType

  return (
    <div>
      <ProgressIndicator currentStep={5} onStepClick={(step) => router.push(`/intake/${['contact', 'mark', 'goods-services', 'use-basis', 'review'][step - 1]}`)} />

      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="mb-8">
          <h1 className="mb-3 text-3xl font-bold text-gray-900">Review & Submit</h1>
          <p className="text-base text-gray-600">
            Please review your application carefully before proceeding to payment.
          </p>
        </div>

        <div className="space-y-6">
          {/* Contact Information */}
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle>Contact Information</CardTitle>
              <Button variant="ghost" size="sm" onClick={() => handleEdit(1)}>
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </Button>
            </CardHeader>
            <CardContent>
              <dl className="grid gap-4 md:grid-cols-2">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Full Name</dt>
                  <dd className="mt-1 text-base text-gray-900">{data.contact?.fullName}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Email</dt>
                  <dd className="mt-1 text-base text-gray-900">{data.contact?.email}</dd>
                </div>
                {data.contact?.phone && (
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Phone</dt>
                    <dd className="mt-1 text-base text-gray-900">{data.contact.phone}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-sm font-medium text-gray-500">Business Name</dt>
                  <dd className="mt-1 text-base text-gray-900">{data.contact?.businessName}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Entity Type</dt>
                  <dd className="mt-1 text-base text-gray-900">{entityTypeLabel}</dd>
                </div>
                <div className="md:col-span-2">
                  <dt className="text-sm font-medium text-gray-500">Address</dt>
                  <dd className="mt-1 text-base text-gray-900">{data.contact?.address}</dd>
                </div>
              </dl>
            </CardContent>
          </Card>

          {/* Mark Information */}
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle>Mark Information</CardTitle>
              <Button variant="ghost" size="sm" onClick={() => handleEdit(2)}>
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </Button>
            </CardHeader>
            <CardContent>
              <dl className="grid gap-4">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Mark Type</dt>
                  <dd className="mt-1 text-base text-gray-900 capitalize">
                    {data.mark?.markType?.replace('-', ' ')}
                  </dd>
                </div>
                {data.mark?.markText && (
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Mark Text</dt>
                    <dd className="mt-1 text-xl font-bold text-gray-900">{data.mark.markText}</dd>
                  </div>
                )}
                {data.mark?.markDescription && (
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Description</dt>
                    <dd className="mt-1 text-base text-gray-700">{data.mark.markDescription}</dd>
                  </div>
                )}
                {data.mark?.markImageUrl && (
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Uploaded File</dt>
                    <dd className="mt-1 text-base text-gray-900">{data.mark.markImageUrl}</dd>
                  </div>
                )}
              </dl>
            </CardContent>
          </Card>

          {/* Goods & Services */}
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle>Goods & Services</CardTitle>
              <Button variant="ghost" size="sm" onClick={() => handleEdit(3)}>
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </Button>
            </CardHeader>
            <CardContent>
              <div className="mb-4 flex flex-wrap gap-2">
                {selectedClasses.map((classNum) => {
                  const cls = trademarkClasses.find((c) => c.number === classNum)
                  return (
                    <Badge key={classNum} variant="primary">
                      Class {classNum} - {cls?.title}
                    </Badge>
                  )
                })}
              </div>
              <div className="space-y-4">
                {selectedClasses.map((classNum) => {
                  const description = data.goodsServices?.descriptions?.[classNum]
                  const cls = trademarkClasses.find((c) => c.number === classNum)
                  return (
                    <div key={classNum}>
                      <dt className="text-sm font-medium text-gray-900">
                        Class {classNum} - {cls?.title}
                      </dt>
                      <dd className="mt-1 text-sm text-gray-700">{description}</dd>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Use Basis */}
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle>Use Basis</CardTitle>
              <Button variant="ghost" size="sm" onClick={() => handleEdit(4)}>
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </Button>
            </CardHeader>
            <CardContent>
              <dl className="grid gap-4">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Filing Basis</dt>
                  <dd className="mt-1 text-base text-gray-900">
                    {data.useBasis?.basis === '1a'
                      ? '1(a) - Use in Commerce'
                      : '1(b) - Intent to Use'}
                  </dd>
                </div>
                {data.useBasis?.basis === '1a' && (
                  <>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <dt className="text-sm font-medium text-gray-500">First Use Date</dt>
                        <dd className="mt-1 text-base text-gray-900">
                          {data.useBasis.firstUseDate}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          First Commerce Date
                        </dt>
                        <dd className="mt-1 text-base text-gray-900">
                          {data.useBasis.firstCommerceDate}
                        </dd>
                      </div>
                    </div>
                    {data.useBasis.specimenUrl && (
                      <div>
                        <dt className="text-sm font-medium text-gray-500">Specimen</dt>
                        <dd className="mt-1 text-base text-gray-900">
                          {data.useBasis.specimenUrl}
                        </dd>
                      </div>
                    )}
                  </>
                )}
                <div>
                  <dt className="text-sm font-medium text-gray-500">Signature</dt>
                  <dd className="mt-1 font-mono text-base text-gray-900">
                    {data.useBasis?.signature}
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>

          {/* Fee Breakdown */}
          <Card className="border-2 border-gray-300 bg-gray-50">
            <CardHeader>
              <CardTitle>Fee Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between border-b border-gray-300 pb-3">
                  <span className="text-gray-700">USPTO Filing Fee ({selectedClasses.length} {selectedClasses.length === 1 ? 'class' : 'classes'})</span>
                  <span className="font-semibold text-gray-900">{formatCurrency(usptoFilingFee)}</span>
                </div>
                <div className="flex justify-between border-b border-gray-300 pb-3">
                  <span className="text-gray-700">Attorney Service Fee</span>
                  <span className="font-semibold text-gray-900">{formatCurrency(attorneyFee)}</span>
                </div>
                <div className="flex justify-between border-t-2 border-gray-400 pt-4 text-xl">
                  <span className="font-bold text-gray-900">Total</span>
                  <span className="font-bold text-gray-900">{formatCurrency(totalFee)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card>
            <CardHeader>
              <CardTitle>Terms & Conditions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Checkbox
                  id="terms"
                  label={
                    <span>
                      I agree to the{' '}
                      <a href="#" className="text-primary-600 hover:underline">
                        Terms of Service
                      </a>
                    </span>
                  }
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                />
                <Checkbox
                  id="privacy"
                  label={
                    <span>
                      I acknowledge the{' '}
                      <a href="#" className="text-primary-600 hover:underline">
                        Privacy Policy
                      </a>
                    </span>
                  }
                  checked={privacyAccepted}
                  onChange={(e) => setPrivacyAccepted(e.target.checked)}
                />
                <Checkbox
                  id="authorization"
                  label="I authorize filing this application with the USPTO"
                  checked={authorizationAccepted}
                  onChange={(e) => setAuthorizationAccepted(e.target.checked)}
                />
                <Checkbox
                  id="fees"
                  label="I understand that filing fees are non-refundable"
                  checked={feesUnderstood}
                  onChange={(e) => setFeesUnderstood(e.target.checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex flex-col items-center gap-6 border-t border-gray-200 pt-8">
            <Button
              size="lg"
              onClick={handleProceed}
              disabled={!canProceed}
              className="min-w-80"
            >
              <CheckCircle className="mr-2 h-5 w-5" />
              Proceed to Payment ({formatCurrency(totalFee)})
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <div className="flex items-center gap-2 text-sm text-gray-600">
              <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span>Secure checkout powered by Stripe</span>
            </div>

            <Button variant="secondary" onClick={handleBack}>
              <ArrowLeft className="mr-2 h-5 w-5" />
              Back
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

