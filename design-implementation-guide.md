# Design Implementation Guide
## TrademarkPilot™ Application

**Last updated:** November 4, 2025  
**Version:** MVP v1.0

---

## Document Overview

This guide explains how to use the design documentation package and provides implementation strategies for building the TrademarkPilot™ application with the specified design priorities: **ease of use**, **robustness**, and **soberness**.

### Documentation Suite

1. **design-system.md** - The foundation
   - Color palette, typography, spacing, components
   - Reference this for all styling decisions
   
2. **page-specifications.md** - Page-by-page layouts
   - Detailed specifications for each page
   - Component assembly and interactions
   
3. **ux-flow.md** - User flows and journeys
   - User personas and navigation
   - Functional requirements per page
   
4. **This document** - Implementation strategy
   - How to build efficiently
   - Best practices and patterns

---

## Design Philosophy

### 1. Ease of Use

**Principles:**
- **Clarity over Cleverness**: Clear labels, obvious actions
- **Progressive Disclosure**: Show complexity only when needed
- **Helpful Guidance**: Context-sensitive help and examples
- **Error Prevention**: Validation before submission
- **Forgiving Design**: Easy to undo, save drafts, recover

**Implementation:**
```
✓ Clear visual hierarchy with typography scale
✓ Consistent button placement and labeling
✓ Inline validation with helpful error messages
✓ Progress indicators for multi-step processes
✓ Contextual tooltips and helper text
✓ Breadcrumbs for navigation context
✓ Search and filter for finding information
```

### 2. Robustness

**Principles:**
- **Reliable**: Works consistently across browsers and devices
- **Performant**: Fast loading, responsive interactions
- **Resilient**: Graceful error handling and recovery
- **Accessible**: Keyboard navigation, screen reader support
- **Tested**: Comprehensive QA across all scenarios

**Implementation:**
```
✓ Browser testing (Chrome, Firefox, Safari, Edge)
✓ Device testing (mobile, tablet, desktop)
✓ Loading states for all async operations
✓ Error boundaries and fallback UI
✓ Offline detection and messaging
✓ Form data persistence (localStorage/sessionStorage)
✓ Optimistic UI updates with rollback
```

### 3. Soberness

**Principles:**
- **Professional**: Trustworthy legal aesthetic
- **Minimalist**: Clean, uncluttered interfaces
- **Conservative**: Muted colors, subtle animations
- **Typography-First**: Strong emphasis on readability
- **Traditional**: Familiar patterns for legal professionals

**Implementation:**
```
✓ Blue and gray color palette (no bright/playful colors)
✓ Subtle shadows and borders (no heavy effects)
✓ Conservative animations (150-300ms, ease-in-out)
✓ Serif fonts for legal documents (Georgia)
✓ Sans-serif for UI (Inter)
✓ Ample whitespace
✓ Card-based layouts with clear sections
```

---

## Technology Stack

### Recommended Tools

**Frontend Framework:**
- **Next.js 14+** with App Router
  - Server components for performance
  - API routes for backend logic
  - Built-in optimization (images, fonts)

**Styling:**
- **Tailwind CSS 3.4+**
  - Utility-first, matches design system
  - Custom config with design tokens
  - JIT mode for optimal bundle size

**Component Library:**
- **shadcn/ui** (Radix UI + Tailwind)
  - Accessible primitives
  - Fully customizable
  - Copy components into codebase
  - Matches design system perfectly

**Form Management:**
- **React Hook Form + Zod**
  - Type-safe validation
  - Performance optimized
  - Easy error handling

**State Management:**
- **React Context** for global state
- **TanStack Query** for server state
  - Caching and invalidation
  - Optimistic updates
  - Loading states

**Animation:**
- **Framer Motion** (sparingly)
  - Page transitions
  - Modal animations
  - Micro-interactions

### File Structure

```
apps/web/
├── app/
│   ├── (marketing)/          # Public pages
│   │   ├── page.tsx           # Landing page
│   │   ├── layout.tsx
│   │   └── components/
│   ├── (portal)/              # Client portal
│   │   ├── dashboard/
│   │   ├── matters/
│   │   ├── documents/
│   │   └── settings/
│   ├── (admin)/               # Attorney dashboard
│   │   ├── dashboard/
│   │   ├── matters/
│   │   ├── clients/
│   │   ├── calendar/
│   │   └── settings/
│   ├── intake/                # Multi-step form
│   │   ├── contact/
│   │   ├── mark/
│   │   ├── goods-services/
│   │   ├── use-basis/
│   │   └── review/
│   └── api/                   # API routes
│       ├── intake/
│       ├── stripe/
│       └── matters/
├── components/
│   ├── ui/                    # Base components (shadcn/ui)
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   ├── modal.tsx
│   │   └── ...
│   ├── forms/                 # Form components
│   │   ├── form-field.tsx
│   │   ├── form-error.tsx
│   │   ├── file-upload.tsx
│   │   └── ...
│   ├── layouts/               # Layout components
│   │   ├── site-header.tsx
│   │   ├── site-footer.tsx
│   │   ├── dashboard-layout.tsx
│   │   └── ...
│   ├── matter/                # Matter-specific
│   │   ├── matter-card.tsx
│   │   ├── status-badge.tsx
│   │   ├── timeline.tsx
│   │   └── ...
│   └── shared/                # Shared components
│       ├── loading-spinner.tsx
│       ├── empty-state.tsx
│       ├── error-boundary.tsx
│       └── ...
├── lib/
│   ├── supabase/
│   │   ├── client.ts
│   │   ├── server.ts
│   │   └── middleware.ts
│   ├── stripe/
│   │   └── client.ts
│   ├── hooks/
│   │   ├── use-auth.ts
│   │   ├── use-matters.ts
│   │   └── ...
│   ├── utils/
│   │   ├── cn.ts              # classNames helper
│   │   ├── format.ts
│   │   └── validators.ts
│   └── constants/
│       ├── status-colors.ts
│       └── class-descriptions.ts
├── styles/
│   ├── globals.css            # Tailwind directives
│   └── print.css              # Print styles
├── types/
│   ├── database.ts            # Supabase types
│   ├── matter.ts
│   ├── user.ts
│   └── ...
└── middleware.ts              # Auth middleware
```

---

## Development Workflow

### Phase 1: Setup (Week 1)

**1. Initialize Project**
```bash
npx create-next-app@latest trademarkmidpilot-web --typescript --tailwind --app
cd trademarkmidpilot-web
```

**2. Configure Tailwind**

Create `tailwind.config.ts`:
```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        // Add all colors from design-system.md
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        serif: ['Georgia', 'serif'],
      },
      boxShadow: {
        'xs': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        'sm': '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
        // Add all shadows from design-system.md
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}
export default config
```

**3. Install Dependencies**
```bash
# Core
npm install @supabase/supabase-js @supabase/auth-helpers-nextjs
npm install @stripe/stripe-js stripe
npm install react-hook-form zod @hookform/resolvers
npm install @tanstack/react-query
npm install date-fns

# UI Components
npx shadcn-ui@latest init
npx shadcn-ui@latest add button input label card badge

# Development
npm install -D @types/node typescript eslint prettier
```

**4. Setup Environment**

Create `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=

NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**5. Configure Fonts**

In `app/layout.tsx`:
```typescript
import { Inter } from 'next/font/google'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
```

### Phase 2: Core Components (Week 1-2)

**Build Base Component Library**

Order of implementation:
1. Button (all variants)
2. Input, Label, FormField
3. Card
4. Badge
5. Modal/Dialog
6. Dropdown
7. Toast/Alert
8. Loading Spinner
9. Empty State
10. Error Boundary

**Example: Button Component**

`components/ui/button.tsx`:
```typescript
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary: "bg-primary-600 text-white hover:bg-primary-700 active:bg-primary-800",
        secondary: "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50",
        destructive: "bg-error-600 text-white hover:bg-error-700",
        ghost: "hover:bg-gray-100 text-gray-700",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-base",
        lg: "h-14 px-8 text-lg",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, isLoading, children, disabled, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Loading...
          </>
        ) : children}
      </button>
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
```

### Phase 3: Landing Page (Week 2)

**Build in Order:**
1. Navigation bar
2. Hero section
3. How It Works
4. Pricing
5. Features grid
6. FAQ
7. Final CTA
8. Footer

**Key Considerations:**
- Mobile-first responsive design
- Optimize images (next/image)
- Lazy load below-the-fold content
- Add subtle scroll animations (Framer Motion)
- SEO metadata
- Performance: Lighthouse score >90

### Phase 4: Intake Form (Weeks 2-3)

**Implementation Strategy:**

**1. Create Form Context**

`lib/contexts/intake-form-context.tsx`:
```typescript
import React, { createContext, useContext, useState, useEffect } from 'react'

interface IntakeFormData {
  contact?: {
    fullName: string
    email: string
    phone?: string
    businessName: string
    entityType: string
    address: string
  }
  mark?: {
    type: string
    text?: string
    image?: File
    description?: string
  }
  goodsServices?: {
    classes: number[]
    descriptions: Record<number, string>
  }
  useBasis?: {
    basis: '1a' | '1b'
    firstUseDate?: string
    firstCommerceDate?: string
    specimen?: File
    signature: string
  }
}

interface IntakeFormContextType {
  data: IntakeFormData
  currentStep: number
  updateData: (step: string, stepData: any) => void
  nextStep: () => void
  prevStep: () => void
  goToStep: (step: number) => void
}

const IntakeFormContext = createContext<IntakeFormContextType | undefined>(undefined)

export function IntakeFormProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<IntakeFormData>(() => {
    // Load from sessionStorage on mount
    if (typeof window !== 'undefined') {
      const saved = sessionStorage.getItem('intake-form-draft')
      return saved ? JSON.parse(saved) : {}
    }
    return {}
  })
  
  const [currentStep, setCurrentStep] = useState(1)

  // Save to sessionStorage whenever data changes
  useEffect(() => {
    sessionStorage.setItem('intake-form-draft', JSON.stringify(data))
  }, [data])

  const updateData = (step: string, stepData: any) => {
    setData(prev => ({ ...prev, [step]: stepData }))
  }

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 5))
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1))
  const goToStep = (step: number) => setCurrentStep(step)

  return (
    <IntakeFormContext.Provider value={{ data, currentStep, updateData, nextStep, prevStep, goToStep }}>
      {children}
    </IntakeFormContext.Provider>
  )
}

export const useIntakeForm = () => {
  const context = useContext(IntakeFormContext)
  if (!context) throw new Error('useIntakeForm must be used within IntakeFormProvider')
  return context
}
```

**2. Create Shared Form Components**

- ProgressIndicator
- FormField wrapper (label + input + error)
- NavigationButtons (Back/Next)

**3. Build Each Step**

Follow specifications in page-specifications.md

**4. Validation**

Use Zod schemas for each step:

```typescript
// lib/schemas/intake.ts
import { z } from 'zod'

export const contactSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  businessName: z.string().min(2, 'Business name required'),
  entityType: z.string().min(1, 'Please select entity type'),
  address: z.string().min(10, 'Complete address required'),
})

export type ContactData = z.infer<typeof contactSchema>

// Similar schemas for each step...
```

**5. File Upload**

Use Supabase Storage for specimens and mark images:

```typescript
async function uploadFile(file: File, bucket: string) {
  const fileName = `${Date.now()}-${file.name}`
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(fileName, file)
  
  if (error) throw error
  return data.path
}
```

### Phase 5: Payment Integration (Week 3)

**Stripe Checkout Implementation:**

**1. Create Checkout Session API**

`app/api/stripe/session/route.ts`:
```typescript
import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createServerClient } from '@/lib/supabase/server'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
})

export async function POST(req: NextRequest) {
  const { matterId, amount } = await req.json()
  
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: [
      {
        price_data: {
          currency: 'usd',
          product_data: {
            name: 'Trademark Application Filing',
            description: `Matter ID: ${matterId}`,
          },
          unit_amount: amount * 100, // Convert to cents
        },
        quantity: 1,
      },
    ],
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/confirmation?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/intake/review`,
    metadata: {
      matterId,
    },
  })

  return NextResponse.json({ sessionId: session.id })
}
```

**2. Handle Webhook**

`app/api/stripe/webhook/route.ts`:
```typescript
import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createServerClient } from '@/lib/supabase/server'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
})

export async function POST(req: NextRequest) {
  const body = await req.text()
  const sig = req.headers.get('stripe-signature')!
  
  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err) {
    return NextResponse.json({ error: 'Webhook signature verification failed' }, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session
    const { matterId } = session.metadata!

    // Update matter record in Supabase
    const supabase = createServerClient()
    await supabase
      .from('matters')
      .update({
        status: 'paid',
        payment_received_at: new Date().toISOString(),
      })
      .eq('id', matterId)

    // Create payment record
    await supabase
      .from('payments')
      .insert({
        matter_id: matterId,
        stripe_session_id: session.id,
        amount: session.amount_total! / 100,
        status: 'completed',
      })

    // Trigger email notification
    // ... email logic
  }

  return NextResponse.json({ received: true })
}
```

### Phase 6: Client Portal (Weeks 4-5)

**1. Authentication Setup**

Use Supabase Auth with middleware:

`middleware.ts`:
```typescript
import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()
  const supabase = createMiddlewareClient({ req, res })
  
  const {
    data: { session },
  } = await supabase.auth.getSession()

  // Protect /portal routes
  if (req.nextUrl.pathname.startsWith('/portal')) {
    if (!session) {
      return NextResponse.redirect(new URL('/portal/login', req.url))
    }
    
    // Check if user is client role
    const { data: user } = await supabase
      .from('users')
      .select('role')
      .eq('id', session.user.id)
      .single()
    
    if (user?.role !== 'client') {
      return NextResponse.redirect(new URL('/unauthorized', req.url))
    }
  }

  // Protect /admin routes
  if (req.nextUrl.pathname.startsWith('/admin')) {
    if (!session) {
      return NextResponse.redirect(new URL('/admin/login', req.url))
    }
    
    const { data: user } = await supabase
      .from('users')
      .select('role')
      .eq('id', session.user.id)
      .single()
    
    if (user?.role !== 'attorney') {
      return NextResponse.redirect(new URL('/unauthorized', req.url))
    }
  }

  return res
}

export const config = {
  matcher: ['/portal/:path*', '/admin/:path*'],
}
```

**2. Build Dashboard**

Follow page-specifications.md for Client Dashboard

**3. Matter Detail Page**

Use tabs for different sections

**4. Real-time Updates**

```typescript
// In matter detail page
useEffect(() => {
  const channel = supabase
    .channel('matter-changes')
    .on(
      'postgres_changes',
      {
        event: 'UPDATE',
        schema: 'public',
        table: 'matters',
        filter: `id=eq.${matterId}`,
      },
      (payload) => {
        setMatter(payload.new)
        toast.success('Matter updated')
      }
    )
    .subscribe()

  return () => {
    supabase.removeChannel(channel)
  }
}, [matterId])
```

### Phase 7: Attorney Dashboard (Weeks 5-6)

**1. Build Layout**

Sidebar + top bar layout

**2. Dashboard Overview**

Stats cards + recent activity

**3. Matter Management**

Table with filters, sorting, pagination

Use TanStack Table for advanced features

**4. Matter Detail (Admin View)**

Full CRUD operations with tabs

**5. Calendar Integration**

Use FullCalendar library for docket calendar

**6. Analytics**

Use Recharts for data visualization

### Phase 8: Testing & Polish (Weeks 7-8)

**1. Unit Tests**
```bash
npm install -D @testing-library/react @testing-library/jest-dom jest
```

Test key components:
- Form validation logic
- Button states
- Card interactions
- Utility functions

**2. Integration Tests**

Test user flows:
- Complete intake process
- Login and view matters
- Upload documents
- Update status

**3. E2E Tests**
```bash
npm install -D @playwright/test
```

Test critical paths:
- Full client onboarding
- Payment processing
- Attorney workflows

**4. Accessibility Audit**
```bash
npm install -D @axe-core/react
```

- Run axe DevTools
- Test keyboard navigation
- Test with screen reader

**5. Performance Optimization**

- Lazy load components
- Optimize images
- Code splitting
- Bundle analysis

**6. Cross-browser Testing**

- Chrome
- Firefox
- Safari
- Edge

**7. Mobile Testing**

- iOS Safari
- Android Chrome
- Responsive breakpoints

---

## Best Practices

### Component Design

**1. Composition over Configuration**
```typescript
// Good
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardBody>Content</CardBody>
</Card>

// Avoid
<Card 
  title="Title"
  content="Content"
  hasHeader={true}
/>
```

**2. Use TypeScript Strictly**
```typescript
interface MatterCardProps {
  matter: Matter
  onView: (id: string) => void
  className?: string
}

export function MatterCard({ matter, onView, className }: MatterCardProps) {
  // Component implementation
}
```

**3. Handle Loading States**
```typescript
if (isLoading) return <Skeleton />
if (error) return <ErrorState error={error} />
if (!data) return <EmptyState />

return <DataDisplay data={data} />
```

**4. Use Error Boundaries**
```typescript
<ErrorBoundary fallback={<ErrorFallback />}>
  <Component />
</ErrorBoundary>
```

### Performance

**1. Memoize Expensive Computations**
```typescript
const sortedMatters = useMemo(() => 
  matters.sort((a, b) => a.date - b.date),
  [matters]
)
```

**2. Optimize Re-renders**
```typescript
const MatterCard = memo(({ matter }: { matter: Matter }) => {
  // Component implementation
})
```

**3. Lazy Load Routes**
```typescript
const AdminDashboard = dynamic(() => import('./admin/dashboard'), {
  loading: () => <LoadingSpinner />,
})
```

**4. Image Optimization**
```typescript
<Image
  src={markImage}
  alt="Trademark mark"
  width={120}
  height={120}
  placeholder="blur"
  loading="lazy"
/>
```

### Accessibility

**1. Semantic HTML**
```typescript
// Use proper elements
<button> not <div onClick>
<nav> for navigation
<main> for main content
<article> for matter cards
```

**2. ARIA Labels**
```typescript
<button aria-label="Close modal">
  <XIcon />
</button>
```

**3. Keyboard Navigation**
```typescript
onKeyDown={(e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    handleAction()
  }
}}
```

**4. Focus Management**
```typescript
const firstInputRef = useRef<HTMLInputElement>(null)

useEffect(() => {
  firstInputRef.current?.focus()
}, [])
```

### Security

**1. Validate All Inputs**
```typescript
const schema = z.object({
  email: z.string().email(),
  // Never trust client input
})
```

**2. Sanitize HTML**
```typescript
import DOMPurify from 'dompurify'

const clean = DOMPurify.sanitize(userInput)
```

**3. Use RLS Policies**
```sql
-- In Supabase
CREATE POLICY "Users can only see their own matters"
ON matters FOR SELECT
USING (auth.uid() = client_id);
```

**4. Secure API Routes**
```typescript
export async function GET(req: NextRequest) {
  const session = await getSession(req)
  if (!session) {
    return new Response('Unauthorized', { status: 401 })
  }
  // ... logic
}
```

---

## Deployment Checklist

### Pre-deployment

- [ ] All tests passing
- [ ] Lighthouse score >90
- [ ] Accessibility audit passed
- [ ] Cross-browser testing completed
- [ ] Mobile testing completed
- [ ] Environment variables configured
- [ ] Database migrations applied
- [ ] RLS policies enabled
- [ ] Error monitoring setup (Sentry)
- [ ] Analytics configured

### Vercel Deployment

1. Connect GitHub repository
2. Configure environment variables
3. Set build command: `npm run build`
4. Deploy preview for testing
5. Run smoke tests on preview
6. Deploy to production
7. Setup custom domain
8. Configure SSL

### Post-deployment

- [ ] Monitor error rates
- [ ] Check performance metrics
- [ ] Verify payment processing
- [ ] Test email notifications
- [ ] Confirm webhook delivery
- [ ] Monitor database performance
- [ ] Set up alerts (Uptime Robot)

---

## Common Patterns

### Loading States

```typescript
// Skeleton Loader
export function MatterCardSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-32 bg-gray-200 rounded-md" />
      <div className="mt-4 h-4 bg-gray-200 rounded w-3/4" />
      <div className="mt-2 h-4 bg-gray-200 rounded w-1/2" />
    </div>
  )
}

// Usage
{isLoading ? (
  <>
    <MatterCardSkeleton />
    <MatterCardSkeleton />
  </>
) : (
  matters.map(matter => <MatterCard key={matter.id} matter={matter} />)
)}
```

### Error States

```typescript
export function ErrorState({ 
  error, 
  retry 
}: { 
  error: Error
  retry?: () => void 
}) {
  return (
    <div className="flex flex-col items-center justify-center p-12">
      <AlertCircleIcon className="w-16 h-16 text-error-600 mb-4" />
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        Something went wrong
      </h3>
      <p className="text-sm text-gray-600 mb-6 text-center max-w-md">
        {error.message}
      </p>
      {retry && (
        <Button onClick={retry}>Try Again</Button>
      )}
    </div>
  )
}
```

### Empty States

```typescript
export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string
  action?: {
    label: string
    onClick: () => void
  }
}) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center">
      <Icon className="w-16 h-16 text-gray-400 mb-4" />
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-600 mb-6 max-w-md">{description}</p>
      {action && (
        <Button onClick={action.onClick}>{action.label}</Button>
      )}
    </div>
  )
}
```

### Toast Notifications

```typescript
// Using sonner or react-hot-toast
import { toast } from 'sonner'

// Success
toast.success('Matter updated successfully')

// Error
toast.error('Failed to update matter')

// Loading
const toastId = toast.loading('Updating matter...')
// Later
toast.success('Matter updated!', { id: toastId })

// Custom
toast.custom((t) => (
  <div className="bg-white border border-gray-200 rounded-md p-4 shadow-lg">
    <p className="font-medium">Custom notification</p>
    <button onClick={() => toast.dismiss(t)}>Dismiss</button>
  </div>
))
```

---

## Troubleshooting

### Common Issues

**1. Tailwind Classes Not Applying**
- Check `content` paths in tailwind.config
- Verify class names (no typos)
- Check for conflicting CSS

**2. Hydration Errors**
- Ensure server and client render same HTML
- Use `suppressHydrationWarning` sparingly
- Check for browser extensions injecting code

**3. Supabase RLS Issues**
- Verify policies in dashboard
- Check user authentication
- Test queries in SQL editor

**4. Stripe Webhook Not Working**
- Verify webhook signature
- Check endpoint URL
- Use Stripe CLI for local testing

**5. Images Not Loading**
- Check Supabase Storage permissions
- Verify bucket policies
- Use signed URLs for private files

---

## Maintenance

### Regular Tasks

**Weekly:**
- Review error logs (Sentry)
- Check performance metrics
- Monitor database size
- Review failed payments

**Monthly:**
- Dependency updates
- Security audits
- Performance optimization
- User feedback review

**Quarterly:**
- Comprehensive testing
- Accessibility audit
- Design system review
- Feature roadmap update

---

## Resources

### Documentation
- Next.js: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- shadcn/ui: https://ui.shadcn.com
- Supabase: https://supabase.com/docs
- Stripe: https://stripe.com/docs

### Tools
- Figma: UI design
- GitHub: Version control
- Vercel: Hosting
- Sentry: Error tracking
- Lighthouse: Performance audit

### Communities
- Next.js Discord
- Tailwind Discord
- Supabase Discord
- Stack Overflow

---

**End of Design Implementation Guide**

This guide provides the foundation for building TrademarkPilot™ with professional polish, robust functionality, and an easy-to-use interface. Follow the specifications in the design-system.md and page-specifications.md documents while adhering to the principles and patterns outlined here.



