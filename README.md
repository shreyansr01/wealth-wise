# WealthWise

> Financial advisory and services platform based in Kolkata — featuring goal-based calculators, insurance and mutual fund guides, a bilingual English/Bengali FAQ, and direct WhatsApp inquiries.

[![Live Demo](https://img.shields.io/badge/Live_Demo-monotosh.vercel.app-emerald?style=flat-square)](https://monotosh.vercel.app/)

![WealthWise Platform Preview](docs/readme_home_page.png)

## Features

- **Calculators**: SIP, Lump Sum, SWP, Retirement, Child Education (`SIP` & `SIP + SWP`), and Marriage planners.
- **Service Guides**: Mutual funds, health/life/motor insurance, and government document & tax services.
- **Bilingual FAQ**: Investment safety, returns, and tax rules in English and Bengali.
- **WhatsApp Integration**: Pre-filled consultation messages and calculator projections sent directly to the advisor.
- **Configurable Profile**: Customize advisor name, contact details, logo, and site URL via `.env` (with built-in fallbacks).

## Tech Stack & Structure

**Stack:** Next.js 15 (App Router) · React 18 · TypeScript · Tailwind CSS · Radix UI · Lucide Icons · Vercel

```text
app/(landing)/         Page routes (/, /insurance, /invest, /documents, /calculators)
components/landing/    Page sections & views
components/calculators/ Goal & return calculator widgets
components/ui/         Shared UI primitives (ServiceCard, inputs, tabs, accordion)
lib/data/              Static service, policy & bilingual FAQ content
lib/                   Financial formulas, Indian ₹ formatting & site config
tests/                 Financial calculation & formatting test suites
```

## Quick Start

```bash
git clone https://github.com/shreyansr01/wealth-wise.git
cd wealth-wise
npm install
cp .env.example .env   # Optional: customize advisor details
npm run dev            # http://localhost:3000
```

### Verification

```bash
npx tsc --noEmit       # Type check
npm run lint           # ESLint check
npm test               # Calculator & formatting test suites
npm run build          # Production build
```

## Author

**Shreyan Sardar** — [Portfolio](https://shreyansr.vercel.app/) · [GitHub](https://github.com/shreyansr01) · [LinkedIn](https://www.linkedin.com/in/shreyansardar/)
