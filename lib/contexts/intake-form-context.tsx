'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import type { ContactData, MarkData, GoodsServicesData, UseBasisData } from '@/lib/schemas/intake'

interface IntakeFormData {
  contact?: ContactData
  mark?: MarkData
  goodsServices?: GoodsServicesData
  useBasis?: UseBasisData
}

interface IntakeFormContextType {
  data: IntakeFormData
  currentStep: number
  updateData: (step: keyof IntakeFormData, stepData: unknown) => void
  nextStep: () => void
  prevStep: () => void
  goToStep: (step: number) => void
  saveDraft: () => void
  loadDraft: () => void
}

const IntakeFormContext = createContext<IntakeFormContextType | undefined>(undefined)

const STORAGE_KEY = 'trademark-intake-draft'

export function IntakeFormProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<IntakeFormData>({})
  const [currentStep, setCurrentStep] = useState(1)

  // Load draft from sessionStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = sessionStorage.getItem(STORAGE_KEY)
      if (saved) {
        try {
          const parsed = JSON.parse(saved)
          setData(parsed.data || {})
          setCurrentStep(parsed.currentStep || 1)
        } catch (error) {
          console.error('Failed to load draft:', error)
        }
      }
    }
  }, [])

  // Save draft to sessionStorage whenever data changes
  const saveDraft = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          data,
          currentStep,
          savedAt: new Date().toISOString(),
        })
      )
    }
  }

  // Auto-save whenever data changes
  useEffect(() => {
    const timer = setTimeout(() => {
      saveDraft()
    }, 500)
    return () => clearTimeout(timer)
  }, [data, currentStep])

  const updateData = (step: keyof IntakeFormData, stepData: unknown) => {
    setData((prev) => ({ ...prev, [step]: stepData }))
  }

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, 5))
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1))
  const goToStep = (step: number) => setCurrentStep(Math.max(1, Math.min(step, 5)))

  const loadDraft = () => {
    if (typeof window !== 'undefined') {
      const saved = sessionStorage.getItem(STORAGE_KEY)
      if (saved) {
        try {
          const parsed = JSON.parse(saved)
          setData(parsed.data || {})
          setCurrentStep(parsed.currentStep || 1)
          return true
        } catch (error) {
          console.error('Failed to load draft:', error)
          return false
        }
      }
    }
    return false
  }

  return (
    <IntakeFormContext.Provider
      value={{
        data,
        currentStep,
        updateData,
        nextStep,
        prevStep,
        goToStep,
        saveDraft,
        loadDraft,
      }}
    >
      {children}
    </IntakeFormContext.Provider>
  )
}

export const useIntakeForm = () => {
  const context = useContext(IntakeFormContext)
  if (!context) {
    throw new Error('useIntakeForm must be used within IntakeFormProvider')
  }
  return context
}
