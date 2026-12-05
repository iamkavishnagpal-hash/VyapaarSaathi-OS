# Implementation Readiness & QA Plan — VyapaarSaathi Website

This document confirms readiness to enter **Milestone C (Website Foundation)** after founder approval of Milestone B.

---

## 1. Architecture Decision Record (ADR-W01): Separate `website/` Application
- **Context:** The existing `src/` directory houses the interactive `Northstar Streetwear` demo OS (`28` routes, `RetailContext`, `localStorage`).
- **Decision:** Build the public SaaS website in an isolated `website/` Vite + React 19 application with its own `package.json`, `vite.config.js`, `src/`, and `dist/`.
- **Consequences:** Zero risk of breaking `src/` tests (`13/13`), lint (`0` errors), or merchant demo flows; independent deployment to `www.vyapaarsaathi.com`.

---

## 2. Milestone Execution & QA Plan (Milestones C–F)
- **Milestone C (Foundation):** Scaffold `website/`, implement tokens (`brand-guidelines.md`, `design-system.md`), shared Header/Footer, SEO `<Head>` manager, and the 12-section Homepage (`homepage-wireframe.md`).
- **Milestone D (Inner Pages):** Build all 21 routes (`sitemap.md`) including `Book a Demo`, `Early Access`, and `Contact` forms with honest Stage 0 integration boundaries.
- **Milestone E (3D & Motion):** Add lazy-loaded Three.js Hero ecosystem (`3d-motion-specification.md`) and Framer Motion transitions with `prefers-reduced-motion` and mobile fallbacks.
- **Milestone F (QA & Launch Prep):** Playwright verification across `1440px`, `1280px`, `1024px`, `768px`, `390px`, `360px`, direct URL refresh on all 21 routes, keyboard/focus audit, `oxlint`, and production `vite build`.

---

## 3. Unresolved Decisions for Founder Review (Before Milestone C)
1. **Domain & Contact Routing:** Confirm whether Stage 0 forms (`Book a Demo`, `Early Access`, `Contact`) should remain pure client-side validated previews or include a `mailto:` fallback address.
2. **Wordmark Finalization:** Confirm `VyapaarSaathi` (single word, camel-case) vs `VyapaarSaathi OS` as the primary header wordmark.
3. **Pricing Page Copy:** Confirm keeping `/pricing` as an honest *"Stage 0 Pilot & Early Access (Custom Scope)"* page without invented INR/USD tier numbers.
