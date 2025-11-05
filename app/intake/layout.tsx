import { IntakeFormProvider } from '@/lib/contexts/intake-form-context'

export default function IntakeLayout({ children }: { children: React.ReactNode }) {
  return <IntakeFormProvider>{children}</IntakeFormProvider>
}
