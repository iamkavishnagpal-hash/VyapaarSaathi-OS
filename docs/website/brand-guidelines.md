# Brand Guidelines — VyapaarSaathi Business OS (Public Website)

**Working Codename:** VyapaarSaathi Business OS (trademark & domain clearance pending).  
**Proposed Public Domain:** `www.vyapaarsaathi.com` (not yet purchased/configured)  
**Proposed App Domain:** `app.vyapaarsaathi.com` (separate authenticated workspace)

---

## 1. Brand Positioning & Editorial Direction
- **Category:** Universal Business Management Operating System.
- **Promise:** *"Your business deserves more than disconnected tools."*
- **Visual Direction:** Editorial clarity + precision engineering + product-led storytelling (inspired by the restraint of Mercury, Ramp, and Linear without copying their layouts or assets).
- **Strictly Avoid:** Cyan-purple gradients, glowing AI brains/robots, floating neon orbs, excessive glassmorphism, fake customer logos/testimonials, or presenting a preconfigured retail storefront as the product.

---

## 2. Wordmark & Mark Treatment
- **Primary Wordmark:** `VyapaarSaathi` set in **Manrope 700** (`-0.025em` tracking), paired with a hairline geometric emblem (`24×24px` or `28×28px` interlocking ledger-frame mark in `#171C1B` / `#F5F1E8` with a `#B58A55` precision corner accent).
- **Clear Space:** Minimum `1×` cap-height around all four sides.
- **No Unapproved Gradients:** Wordmark is strictly monochrome Obsidian on light surfaces or Warm Porcelain on dark surfaces.

---

## 3. Refined Color Palette & WCAG 2.1 Contrast Validation
Starting tokens (`#171C1B`, `#F5F1E8`, `#B58A55`, `#777D70`) were audited mathematically on `2026-12-05`. Darkened/lightened accessible text variants are paired below so all body and UI copy meets **WCAG 2.1 AA (`>= 4.5:1`)**:

| Token | Hex | Role | Verified Contrast Pair |
|---|---|---|---|
| `--brand-obsidian` | `#171C1B` | Primary dark canvas & light-mode primary ink | `15.29:1` on `#F5F1E8` (AAA) |
| `--brand-porcelain` | `#F5F1E8` | Primary light editorial canvas & dark-mode ink | `15.29:1` on `#171C1B` (AAA) |
| `--brand-porcelain-soft` | `#EBE5D8` | Secondary elevated light surface / card inset | — |
| `--brand-obsidian-soft` | `#202725` | Secondary elevated dark surface / showcase frame | — |
| `--brand-brass` | `#B58A55` | Dark-mode accent, hairline dividers, active borders | `5.52:1` on `#171C1B` (AA); `2.77:1` on `#F5F1E8` (decorative only on light) |
| `--brand-brass-ink` | `#8A6232` | Accessible brass text/links on Warm Porcelain | `4.81:1` on `#F5F1E8` (AA) |
| `--brand-olive` | `#777D70` | Hairline rules & large decorative indices only | `3.76:1` on `#F5F1E8` (not for small body text) |
| `--brand-olive-ink` | `#575D52` | Secondary body/caption ink on Warm Porcelain | `6.02:1` on `#F5F1E8` (AA) |
| `--brand-olive-light` | `#A9AFA3` | Secondary body/caption ink on Obsidian | `7.67:1` on `#171C1B` (AAA) |

---

## 4. Light & Dark Surface Strategy
- **Editorial / Narrative Sections (Warm Porcelain `#F5F1E8`):** Problem story, Feature storytelling, How It Works, Pricing, Company, Legal, Forms. Maximizes reading comfort and editorial credibility.
- **Cinematic / Technical / Showcase Sections (Obsidian `#171C1B`):** Hero ecosystem band, Real Product Interface Showcase frames, Saathi AI workflow, Trust & Governance (`R0–R4`), Developer Ecosystem. Creates natural visual rhythm without gradient noise.

---

## 5. Photography & 3D Art Direction
- **Product Evidence First:** Use genuine Playwright screenshots of the React 19 app (`docs/website/screenshots/`) labeled `Interactive Demo Preview` — never generic stock office photos.
- **3D Materiality:** Matte architectural slate, brushed brass (`metalness: 0.65, roughness: 0.35`), warm porcelain ceramics, soft studio key + rim lighting. Zero neon bloom or particle storms.
