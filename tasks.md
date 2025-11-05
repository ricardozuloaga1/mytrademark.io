# Development Tasks & Timeline
## TrademarkPilot™ Application Build Plan

**Last updated:** November 3, 2025  
**Timeline:** 8 weeks

---

## 1. Repository Structure

```
root/
├─ apps/
│  └─ web/                      # Next.js application
│     ├─ app/                   # Pages & routes (App Router)
│     │  ├─ (marketing)/        # Public pages
│     │  ├─ (portal)/           # Client portal
│     │  ├─ (admin)/            # Attorney dashboard
│     │  └─ api/                # API routes
│     ├─ components/            # UI components
│     │  ├─ ui/                 # Base UI primitives
│     │  ├─ forms/              # Form components
│     │  └─ layouts/            # Layout components
│     ├─ lib/                   # Utilities & hooks
│     │  ├─ hooks/              # Custom React hooks
│     │  ├─ utils/              # Helper functions
│     │  ├─ supabase/           # Supabase client
│     │  └─ stripe/             # Stripe client
│     ├─ styles/                # Global styles & Tailwind
│     ├─ types/                 # TypeScript type definitions
│     └─ middleware.ts          # Auth middleware
├─ packages/
│  ├─ ui/                       # Shared UI components
│  ├─ config/                   # Shared configurations
│  │  ├─ eslint/                # ESLint configs
│  │  ├─ tailwind/              # Tailwind configs
│  │  └─ typescript/            # TypeScript configs
│  └─ database/                 # Database types & schemas
├─ supabase/
│  ├─ migrations/               # SQL migrations
│  ├─ functions/                # Edge functions
│  └─ seed.sql                  # Seed data
├─ .github/
│  └─ workflows/                # CI/CD pipelines
├─ docs/                        # Documentation
└─ tests/
   ├─ unit/                     # Unit tests
   ├─ integration/              # Integration tests
   └─ e2e/                      # End-to-end tests
```

---

## 2. Development Tasks by Feature

### A. Project Setup

**Estimated Time:** Week 1

#### Tasks:
- [ ] Initialize monorepo with Turborepo or Nx
- [ ] Configure Next.js with App Router
- [ ] Setup TailwindCSS with custom theme
- [ ] Configure TypeScript with strict mode
- [ ] Create Supabase project and connect via service key
- [ ] Configure Stripe credentials in `.env`
- [ ] Setup ESLint + Prettier
- [ ] Create CI pipeline for lint + typecheck + test
- [ ] Initialize Git repository with proper `.gitignore`
- [ ] Setup development environment documentation

**Deliverable:** Clean repo scaffold ready for feature development

**Acceptance Criteria:**
- All team members can run `npm install` and `npm run dev` successfully
- Environment variables documented in `.env.example`
- CI pipeline passes on initial commit

---

### B. Intake Form + Payment Flow

**Estimated Time:** Weeks 2-3

#### Tasks:
- [ ] Design form UI/UX with Figma (optional)
- [ ] Create multi-step form using React Hook Form + Zod
- [ ] Implement Step 1: Contact Information
- [ ] Implement Step 2: Mark Type Selection
- [ ] Implement Step 3: Goods/Services Selection
- [ ] Implement Step 4: Use Basis Information
- [ ] Implement Step 5: Review & Confirmation
- [ ] Add progress indicator and navigation
- [ ] Implement form state persistence in sessionStorage
- [ ] Integrate Stripe Checkout Session API
- [ ] Create `/api/stripe/session` endpoint
- [ ] Create webhook endpoint `/api/stripe/webhook`
- [ ] Implement webhook signature verification
- [ ] On payment success → insert record in `matters` table
- [ ] Generate PDF summary using jsPDF or pdf-lib
- [ ] Email PDF to client after successful payment
- [ ] Add error handling and retry logic
- [ ] Implement form analytics tracking

**Deliverable:** Fully functional intake form + Stripe workflow

**Acceptance Criteria:**
- User can complete all form steps without errors
- Form data persists across page refreshes
- Stripe payment creates matter record in database
- Client receives confirmation email with PDF
- Error states are handled gracefully

---

### C. Supabase Database Schema

**Estimated Time:** Week 1 (parallel with setup)

#### Tasks:
- [ ] Design ERD for all tables
- [ ] Create `users` table with auth integration
- [ ] Create `matters` table with status enum
- [ ] Create `marks` table with trademark details
- [ ] Create `goods_services` table with class codes
- [ ] Create `payments` table with Stripe integration
- [ ] Create `deadlines` table with notification flags
- [ ] Create `documents` table with storage URLs
- [ ] Create `audit_log` table with action tracking
- [ ] Add RLS policies for client role
- [ ] Add RLS policies for attorney role
- [ ] Add RLS policies for admin role
- [ ] Define indexes: `unique(serial_number)`, foreign keys
- [ ] Implement database triggers for `updated_at` timestamps
- [ ] Implement triggers for audit logging
- [ ] Create database functions for common queries
- [ ] Write migration scripts in `/supabase/migrations`
- [ ] Create seed data for testing
- [ ] Document schema in README

**Deliverable:** Complete schema migration scripts in `/supabase/migrations`

**Acceptance Criteria:**
- All tables created with proper relationships
- RLS policies prevent unauthorized access
- Migrations can be run repeatedly (idempotent)
- Seed data includes test users and matters

---

### D. Attorney Dashboard

**Estimated Time:** Week 4

#### Tasks:
- [ ] Create protected route `/admin` with auth guard
- [ ] Implement Supabase Auth session check
- [ ] Design dashboard layout with sidebar navigation
- [ ] Build matter list table component
- [ ] Add filters: by status, date range, class
- [ ] Add search functionality by client name or serial
- [ ] Add sorting by various columns
- [ ] Implement pagination for large datasets
- [ ] Create matter detail view page
- [ ] Display client information section
- [ ] Display payment history section
- [ ] Add notes/comments section with rich text editor
- [ ] Add document upload functionality
- [ ] Display document list with download links
- [ ] Add quick actions: update status, assign serial
- [ ] Implement status update modal
- [ ] Create form for adding new deadlines
- [ ] Integrate chart for pending vs. completed filings
- [ ] Add revenue analytics dashboard
- [ ] Implement activity timeline
- [ ] Add bulk actions for multiple matters

**Deliverable:** CRUD-enabled admin panel for matter management

**Acceptance Criteria:**
- Attorney can view all matters with filters
- Matter details show complete information
- Status updates reflect immediately
- Documents can be uploaded and downloaded
- Charts display accurate statistics

---

### E. Client Portal

**Estimated Time:** Week 5

#### Tasks:
- [ ] Create protected route `/portal` with client auth
- [ ] Implement Supabase Auth guard for clients
- [ ] Design client dashboard layout
- [ ] Build matters overview dashboard
- [ ] Display matter cards with status badges
- [ ] Create matter detail page
- [ ] Show serial number and mark information
- [ ] Display goods/services list
- [ ] Show filing class information
- [ ] Display deadline timeline
- [ ] Add status tracking visual (progress bar)
- [ ] Show payment history
- [ ] Create document library section
- [ ] Add file download functionality with security checks
- [ ] Implement PDF preview in browser
- [ ] Add support contact form
- [ ] Integrate email API for contact form
- [ ] Create profile/settings page
- [ ] Allow contact information updates
- [ ] Add password change functionality
- [ ] Implement notification preferences

**Deliverable:** Logged-in client dashboard with read-only view

**Acceptance Criteria:**
- Client sees only their own matters (RLS enforced)
- All matter information is displayed accurately
- Documents can be previewed and downloaded
- Contact form sends emails to attorney
- Profile updates save successfully

---

### F. Docketing Automation

**Estimated Time:** Week 6

#### Tasks:
- [ ] Setup n8n instance (cloud or self-hosted)
- [ ] Research USPTO TSDR API documentation
- [ ] Create n8n workflow for TSDR polling
- [ ] Implement daily cron schedule
- [ ] Build TSDR API request handler
- [ ] Parse XML/JSON response from TSDR
- [ ] Map USPTO status codes to internal statuses
- [ ] Update `matters.status` field
- [ ] Insert new deadlines into `deadlines` table
- [ ] Update existing deadlines if changed
- [ ] Trigger email notifications on status changes
- [ ] Trigger SMS notifications (optional)
- [ ] Log every change in `audit_log`
- [ ] Implement error handling and retry logic
- [ ] Add webhook endpoint for manual trigger
- [ ] Create admin UI for viewing automation logs
- [ ] Setup monitoring alerts for failed jobs
- [ ] Document automation workflow

**Deliverable:** Scheduled automation pipeline tested and connected

**Acceptance Criteria:**
- TSDR data syncs daily without manual intervention
- Status changes trigger appropriate notifications
- Deadlines are accurately calculated and stored
- Failed syncs are logged and alerted
- Manual trigger works from admin dashboard

---

### G. Notifications & Emails

**Estimated Time:** Week 7

#### Tasks:
- [ ] Setup Resend or SendGrid account
- [ ] Configure API keys in environment
- [ ] Design email templates with branding
- [ ] Create "Intake Confirmation" template
- [ ] Create "Payment Receipt" template
- [ ] Create "Status Update" template
- [ ] Create "Deadline Reminder" template
- [ ] Create "Document Uploaded" template
- [ ] Implement email sending function
- [ ] Add dynamic data injection to templates
- [ ] Create Supabase Edge Function for emails
- [ ] Setup database trigger for status changes
- [ ] Setup trigger for new deadlines
- [ ] Implement email queue for batch sending
- [ ] Add SMS notifications with Twilio (optional)
- [ ] Create notification preferences management
- [ ] Add unsubscribe functionality
- [ ] Test all email templates
- [ ] Monitor email delivery rates

**Deliverable:** Email automation working with dynamic data

**Acceptance Criteria:**
- All email templates render correctly
- Emails trigger on appropriate events
- Dynamic data populates accurately
- Users can manage notification preferences
- Email delivery rate >95%

---

### H. QA & Deployment

**Estimated Time:** Week 8

#### Tasks:
- [ ] Write unit tests for form validation logic
- [ ] Write unit tests for Stripe webhook handler
- [ ] Write unit tests for API routes
- [ ] Write unit tests for utility functions
- [ ] Setup integration testing environment
- [ ] Write integration test: intake → payment → record
- [ ] Write integration test: auth flows
- [ ] Write integration test: file uploads
- [ ] Setup Cypress or Playwright for E2E
- [ ] Write E2E test: complete client workflow
- [ ] Write E2E test: attorney matter management
- [ ] Write E2E test: client portal access
- [ ] Achieve >70% test coverage
- [ ] Run Lighthouse performance audit
- [ ] Optimize for Core Web Vitals
- [ ] Setup Vercel project
- [ ] Configure environment variables in Vercel
- [ ] Connect Supabase to production
- [ ] Deploy preview environment
- [ ] Run smoke tests on preview
- [ ] Setup custom domain
- [ ] Configure SSL certificate
- [ ] Deploy to production
- [ ] Setup error monitoring with Sentry
- [ ] Setup uptime monitoring with UptimeRobot
- [ ] Create deployment documentation
- [ ] Train client on system usage

**Deliverable:** Production-ready deployment with CI/CD pipeline

**Acceptance Criteria:**
- All tests pass with >70% coverage
- Lighthouse score >90
- Production deployment successful
- Custom domain configured with SSL
- Monitoring alerts configured
- Documentation complete

---

## 3. Milestone Timeline (8 Weeks)

| Week | Focus | Deliverable |
|------|-------|-------------|
| **1** | Project Setup | Repo initialized, environment configured, database schema designed |
| **2** | Intake Form | Multi-step form with validation completed |
| **3** | Payment Integration | Stripe checkout and webhooks working |
| **4** | Attorney Dashboard | Admin CRUD interface functional |
| **5** | Client Portal | Client dashboard and matter views complete |
| **6** | Automation | TSDR polling and status sync operational |
| **7** | Notifications | Email/SMS automation implemented |
| **8** | Testing & Deploy | QA complete, production deployment live |

---

## 4. Dependencies & Blockers

### Critical Dependencies:
- Supabase project approval and setup
- Stripe account activation
- USPTO TSDR API access credentials
- Domain name registration and DNS configuration

### Potential Blockers:
- Stripe webhook testing requires public URL (use ngrok for local dev)
- TSDR API rate limits may require caching strategy
- Email deliverability issues require domain verification
- RLS policy debugging can be time-consuming

---

## 5. Team & Resources

### Roles Needed:
- **Full-stack Developer** (primary)
- **UI/UX Designer** (templates and guidance)
- **QA Engineer** (testing support)
- **DevOps** (deployment and monitoring setup)

### External Services:
- Vercel (hosting)
- Supabase (backend)
- Stripe (payments)
- Resend/SendGrid (email)
- n8n (automation)
- Sentry (monitoring)

---

## 6. Post-MVP Enhancements

Future iterations may include:
- Mobile app (React Native)
- Advanced analytics dashboard
- Multi-attorney practice management
- International trademark support
- Client messaging system
- AI-powered classification suggestions
- Automated document generation
- Calendar integration
- API for third-party integrations



