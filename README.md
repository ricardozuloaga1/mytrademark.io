# TrademarkPilot™ Application

Professional trademark registration platform built with Next.js, Supabase, and Stripe.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- A Supabase account
- A Stripe account

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   Then fill in your Supabase and Stripe credentials in `.env`

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── (marketing)/       # Public pages (landing, intake)
│   ├── (portal)/          # Client portal
│   ├── (admin)/           # Attorney dashboard
│   └── api/               # API routes
├── components/
│   ├── ui/                # Base UI components
│   ├── forms/             # Form components
│   └── layouts/           # Layout components
├── lib/
│   ├── utils.ts           # Utility functions
│   ├── supabase/          # Supabase client
│   └── stripe/            # Stripe client
└── types/                 # TypeScript definitions
```

## 🛠️ Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** Radix UI primitives + custom components
- **Backend:** Supabase (PostgreSQL, Auth, Storage)
- **Payments:** Stripe
- **Forms:** React Hook Form + Zod
- **State:** TanStack Query

## 📚 Documentation

- [Design System](./design-system.md)
- [Page Specifications](./page-specifications.md)
- [UX Flow](./ux-flow.md)
- [Implementation Guide](./design-implementation-guide.md)
- [Tasks & Timeline](./tasks.md)

## 🎨 Design Principles

1. **Ease of Use** - Clear, intuitive, forgiving
2. **Robustness** - Reliable, performant, accessible
3. **Soberness** - Professional legal aesthetic

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript compiler check

## 🔐 Environment Variables

See `.env.example` for required environment variables.

## 📄 License

Proprietary - All rights reserved

---

Built with ❤️ using Next.js and Supabase



