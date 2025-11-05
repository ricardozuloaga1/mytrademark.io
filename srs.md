# Software Requirements Specification (SRS)
## TrademarkPilot™ Application - MVP v1.0

**Last updated:** November 3, 2025

---

## 1. Functional Requirements

### FR1: Multi-step Intake Form
**Description:** Multi-step intake form saves progress to Supabase  
**Priority:** P0 (Critical)  
**User Story:** As a client, I want to complete a trademark application form in multiple steps so I can save my progress and return later.

### FR2: Payment Processing
**Description:** Stripe payment success triggers matter creation  
**Priority:** P0 (Critical)  
**User Story:** As a client, I want my payment to automatically create my case so I can immediately track my trademark application.

### FR3: Attorney Dashboard CRUD
**Description:** Admin dashboard allows CRUD operations on all matters  
**Priority:** P0 (Critical)  
**User Story:** As an attorney, I want to view, edit, and manage all client matters in one place so I can efficiently handle my caseload.

### FR4: Client Portal Access
**Description:** Client portal displays personal matter data only  
**Priority:** P0 (Critical)  
**User Story:** As a client, I want to securely view only my trademark applications and their status so I can stay informed about my cases.

### FR5: USPTO Status Synchronization
**Description:** TSDR polling updates matter statuses automatically  
**Priority:** P1 (High)  
**User Story:** As an attorney, I want USPTO status updates to sync automatically so I don't have to manually check each application.

### FR6: Automated Notifications
**Description:** Email/SMS notifications trigger on defined status events  
**Priority:** P1 (High)  
**User Story:** As a client, I want to receive notifications when my trademark status changes so I'm always informed about important updates.

### FR7: Audit Logging
**Description:** Audit logging for all system and user actions  
**Priority:** P1 (High)  
**User Story:** As an attorney, I want a complete audit trail of all actions so I can maintain compliance and track case history.

---

## 2. Non-Functional Requirements

### NFR1: Performance
**Description:** <2.5s page load; <400ms DB query response  
**Metric:** Lighthouse Performance Score >90  
**Testing:** Performance testing with real-world data loads

### NFR2: Availability
**Description:** 99.5% uptime  
**Metric:** Monthly uptime percentage  
**Testing:** UptimeRobot monitoring

### NFR3: Security
**Description:** Secure RLS enforcement for all Supabase tables  
**Metric:** Zero unauthorized data access incidents  
**Testing:** Security audit and penetration testing

### NFR4: Code Quality
**Description:** Codebase linted and type-safe (ESLint, TypeScript strict mode)  
**Metric:** Zero TypeScript errors, ESLint passing  
**Testing:** CI/CD pipeline checks

### NFR5: Data Backup
**Description:** Automated daily Supabase backups  
**Metric:** 100% backup success rate, <24hr recovery time  
**Testing:** Backup restoration drills

---

## 3. Database Schema Summary

### 3.1 Key Tables

| Table | Description |
|-------|-------------|
| `users` | User accounts (clients and attorneys) |
| `matters` | Trademark application cases |
| `marks` | Trademark mark details |
| `goods_services` | Goods and services classifications |
| `payments` | Payment transaction records |
| `deadlines` | Important dates and deadlines |
| `documents` | Uploaded and generated documents |
| `audit_log` | System activity audit trail |

### 3.2 Key Relationships

```
users.id → matters.client_id (one-to-many)
matters.id → marks.matter_id (one-to-one)
matters.id → payments.matter_id (one-to-many)
matters.id → documents.matter_id (one-to-many)
matters.id → deadlines.matter_id (one-to-many)
matters.id → goods_services.matter_id (one-to-many)
```

### 3.3 Constraints

- `matters.serial_number` - UNIQUE constraint
- `users.email` - UNIQUE constraint
- Row Level Security (RLS) enabled on all tables
- Foreign key constraints with CASCADE on delete where appropriate

---

## 4. API Endpoints

### 4.1 Intake & Payment

```
POST /api/intake
Description: Create draft matter from intake form
Auth: Optional (creates anonymous session)
Request: { contactInfo, markDetails, goodsServices, useBasis }
Response: { matterId, status, nextStep }
```

```
POST /api/stripe/session
Description: Create Stripe Checkout session
Auth: Optional (session-based)
Request: { matterId, amount, successUrl, cancelUrl }
Response: { sessionId, checkoutUrl }
```

```
POST /api/stripe/webhook
Description: Handle payment confirmation from Stripe
Auth: Stripe signature verification
Request: Stripe Event object
Response: { received: true }
```

### 4.2 Matter Management

```
GET /api/matters/:id
Description: Fetch matter details
Auth: Required (user or attorney)
Response: { matter, mark, documents, deadlines, payments }
```

```
GET /api/tsdr/:serial
Description: Fetch USPTO status for serial number
Auth: Required (attorney only)
Response: { status, statusDate, deadlines, actions }
```

---

## 5. Testing & Validation

### 5.1 Unit Testing
- Form validation logic
- Stripe API integration
- Database triggers and functions
- Utility functions and helpers

### 5.2 Integration Testing
- Webhook → Supabase record creation
- Authentication flows
- Payment processing end-to-end
- Email notification triggers

### 5.3 End-to-End Testing
- Complete client intake workflow
- Attorney matter management workflow
- Status update synchronization
- Document upload and retrieval

### 5.4 Test Coverage Goals
- **Core modules:** >70%
- **API routes:** >80%
- **Database functions:** >60%
- **UI components:** >50%

---

## 6. Deployment & Monitoring

### 6.1 Deployment Architecture

```
Production Environment:
├─ Vercel (Frontend & API Routes)
│  └─ Next.js App with serverless functions
├─ Supabase (Backend Services)
│  ├─ PostgreSQL Database
│  ├─ Authentication
│  ├─ Storage
│  └─ Edge Functions
├─ n8n (Automation) - Self-hosted or cloud
└─ Stripe (Payment Processing)
```

### 6.2 Monitoring Stack

| Service | Purpose |
|---------|---------|
| **Sentry** | Error tracking and performance monitoring |
| **UptimeRobot** | Availability monitoring and alerts |
| **Vercel Analytics** | Frontend performance metrics |
| **Supabase Dashboard** | Database performance and logs |
| **Stripe Dashboard** | Payment monitoring |

### 6.3 CI/CD Pipeline

```yaml
Workflow:
1. Code push to main branch
2. Run linting (ESLint)
3. Run type checking (TypeScript)
4. Run unit tests (Jest)
5. Build application
6. Deploy to Vercel preview
7. Run E2E tests (Cypress)
8. Deploy to production (on approval)
```

---

## 7. Security Requirements

### 7.1 Authentication & Authorization
- Supabase Auth with email/password
- JWT token-based session management
- Role-based access control (client vs attorney)
- RLS policies enforcing data isolation

### 7.2 Data Protection
- All data encrypted in transit (TLS 1.3)
- Sensitive data encrypted at rest
- PII handling compliant with privacy regulations
- Regular security audits

### 7.3 Payment Security
- PCI DSS compliance via Stripe
- No credit card data stored in application
- Webhook signature verification
- Payment intent idempotency

---

## 8. Compliance & Legal

### 8.1 Data Privacy
- Privacy policy disclosure
- User data export capability
- Account deletion functionality
- Data retention policies

### 8.2 Attorney-Client Privilege
- Secure communication channels
- Document access controls
- Audit logging for compliance
- Data breach notification procedures


