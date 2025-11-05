import { z } from 'zod'

// Step 1: Contact Information Schema
export const contactSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  businessName: z.string().min(2, 'Business name is required'),
  entityType: z.string().min(1, 'Please select an entity type'),
  address: z.string().min(10, 'Complete address is required'),
})

export type ContactData = z.infer<typeof contactSchema>

// Step 2: Mark Information Schema
export const markSchema = z.object({
  markType: z.enum(['standard', 'stylized', 'sound', 'other'], {
    required_error: 'Please select a mark type',
  }),
  markText: z.string().optional(),
  markDescription: z.string().optional(),
  markImageUrl: z.string().optional(),
})

export type MarkData = z.infer<typeof markSchema>

// Step 3: Goods & Services Schema
export const goodsServicesSchema = z.object({
  selectedClasses: z.array(z.number()).min(1, 'Select at least one class'),
  descriptions: z.record(z.string().min(10, 'Description must be at least 10 characters')),
})

export type GoodsServicesData = z.infer<typeof goodsServicesSchema>

// Step 4: Use Basis Schema
export const useBasisSchema = z.object({
  basis: z.enum(['1a', '1b'], { required_error: 'Please select a filing basis' }),
  firstUseDate: z.string().optional(),
  firstCommerceDate: z.string().optional(),
  specimenUrl: z.string().optional(),
  signature: z.string().min(2, 'Signature is required'),
  declarationAccepted: z.boolean().refine((val) => val === true, {
    message: 'You must accept the declaration',
  }),
})

export type UseBasisData = z.infer<typeof useBasisSchema>

// Entity type options
export const entityTypes = [
  { value: 'sole-proprietorship', label: 'Sole Proprietorship' },
  { value: 'partnership', label: 'Partnership' },
  { value: 'llc', label: 'Limited Liability Company (LLC)' },
  { value: 'corporation', label: 'Corporation' },
  { value: 'non-profit', label: 'Non-profit Organization' },
  { value: 'other', label: 'Other' },
]

// Mark type options
export const markTypes = [
  {
    value: 'standard',
    label: 'Standard Character Mark',
    description: 'Text only, no special styling or design',
    example: 'Example: "ACME" or "MyBrand"',
  },
  {
    value: 'stylized',
    label: 'Stylized/Design Mark',
    description: 'Logo, stylized text, or design elements',
    example: 'Example: A logo with unique fonts or graphics',
  },
  {
    value: 'sound',
    label: 'Sound Mark',
    description: 'Audio signature or jingle',
    example: 'Example: NBC chimes or MGM lion roar',
  },
  {
    value: 'other',
    label: 'Other',
    description: 'Other type of trademark',
    example: 'Example: Color, scent, or motion mark',
  },
]
