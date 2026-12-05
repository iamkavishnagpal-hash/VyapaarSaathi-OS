# Information Architecture & Engineering Boundaries — VyapaarSaathi Website

---

## 1. Bounded-Context Separation (ADR Summary)
- **Public Marketing Context (`website/`):**
  - Purpose: Product storytelling, architecture transparency, lead capture UI (`Book a Demo`, `Early Access`, `Contact`).
  - Domain: `www.vyapaarsaathi.com` (proposed).
  - Build: Independent Vite + React 19 SPA (`website/package.json`, `website/dist/`).
- **Authenticated Workspace Context (`src/`):**
  - Purpose: Interactive `Northstar Streetwear` demo workspace (and future Stage 1+ multi-tenant ERP/Commerce OS).
  - Domain: `app.vyapaarsaathi.com` (proposed).
  - Rule: Zero marketing routes inside `src/App.jsx`; zero merchant state (`RetailContext`) imported into `website/`.

---

## 2. Navigation & Content Architecture
- **Global Header:** Brand Wordmark (`/`), `Platform`, `Solutions`, `Developers`, `Company`, `Book a Walkthrough` (`/book-a-demo`), `Get Early Access` (`/early-access`).
- **Per-Page SEO Metadata:** Every route sets document `<title>`, `<meta name="description">`, OpenGraph title/description, and canonical path cleanly on route change.
- **Structured Data Modules:** Store feature definitions, industry packs, FAQ items, and status badges (`IMPLEMENTED`, `DEMO`, `PARTIAL`, `PLANNED`) in typed/structured JS data files (`website/src/data/`) so status labels stay consistent across Homepage, `/features`, and `/solutions/*`.

---

## 3. Form & Data Governance Boundary
- **No Fake Persistence of PII:** Submitted form payloads (`Name`, `Email`, `Company`) are held **only in React component memory** for the confirmation state and are **never** written to `localStorage` or `sessionStorage`.
- **Explicit Integration Boundary:** Every form displays a calm, honest status notice explaining that live CRM dispatch is `PLANNED` (not connected in this static preview), while providing a copyable summary or `mailto:` fallback if configured.
