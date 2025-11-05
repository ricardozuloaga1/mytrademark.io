# Product Requirements Document (PRD)
## TrademarkPilot™ Application - MVP v1.0

**Last updated:** November 3, 2025

---

## 1. Summary

This PRD defines the build requirements for the **TrademarkPilot™ Application**, the web-based system powering the tech-enabled trademark practice. The MVP will be a functional application built with Next.js + Supabase + Stripe that supports client intake, automated docket tracking, payments, and a human-in-the-loop workflow for the attorney.

---

## 2. Objective

Develop a production-grade MVP within **8 weeks**, enabling real client onboarding, payments, and status tracking through an automated and secure web platform.

---

## 3. Goals & KPIs

- ✅ **100% functional intake → payment → docket → portal workflow**
- ✅ **Deploy fully functional MVP** on Vercel with Supabase backend
- ✅ **Stripe Checkout success** → Supabase Matter record auto-creation
- ✅ **90+ Lighthouse performance score**
- ✅ **Test coverage >70%** for core modules

---

## 4. Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js (App Router), TypeScript, TailwindCSS |
| **Backend** | Supabase (Postgres, Auth, Storage, RLS) |
| **Automation** | n8n (TSDR polling, reminders) |
| **Payments** | Stripe (Checkout + Webhooks) |
| **Notifications** | Resend/SendGrid (email), Twilio (optional SMS) |
| **Deployment** | Vercel (frontend), Supabase (backend) |

---

## 5. System Overview

The app is divided into **four core modules**:

### 5.1 Public Intake
- Client-facing form and Stripe payment
- Multi-step intake process
- Automated payment processing

### 5.2 Attorney Dashboard
- Admin interface for all matters
- Complete CRUD operations
- Matter management and status updates

### 5.3 Client Portal
- Secure access for clients
- View status and documents
- Matter tracking and communication

### 5.4 Docketing Automation
- Background jobs for USPTO updates
- Automated status synchronization
- Deadline tracking and notifications

---

## 6. Success Criteria

The MVP is considered successful when:

1. **Functional Completeness**: All four modules are operational
2. **Payment Integration**: Stripe checkout creates Supabase records automatically
3. **Performance**: Achieves 90+ Lighthouse score
4. **Security**: RLS policies properly enforced
5. **Reliability**: 99.5% uptime during testing period
6. **Code Quality**: >70% test coverage maintained

---

## 7. Out of Scope (Post-MVP)

- Mobile native applications
- Advanced analytics and reporting
- Multi-attorney practice management
- International trademark filing support
- Client communication portal with messaging
- Advanced document generation templates


