# Homepage Wireframe & 12-Section Specification — VyapaarSaathi Website

Covers **Desktop (`1440px` / `1280px`)**, **Tablet (`768px`)**, and **Mobile (`390px`)** layouts across all 12 narrative sections.

---

## 1. Desktop (`1440px`) & Mobile (`390px`) Structural Wireframe

```text
DESKTOP (1440px, 12-col)                      MOBILE (390px, 4-col)
+-----------------------------------------+   +------------------------+
| [VyapaarSaathi]  Platform Sol Dev Co CTA|   | [VyapaarSaathi]  [=]   |
+-----------------------------------------+   +------------------------+
| S1 HERO (Obsidian #171C1B)              |   | S1 HERO                |
|  [Headline 7 cols]  | [3D + Preview 5c] |   |  Headline + CTAs       |
|  CTAs: Explore / Book Walkthrough       |   |  Real UI Preview Frame |
+-----------------------------------------+   +------------------------+
| S2 REAL PRODUCT SHOWCASE (ObsidianSoft) |   | S2 PRODUCT SHOWCASE    |
|  Tabs: Dash | Inv | Orders | PO R3 | AI |   |  Pill Tabs (scroll)    |
|  [1440px Screenshot + Hotspots]         |   |  [Mobile-fitted Frame] |
+-----------------------------------------+   +------------------------+
| S3 EMOTIONAL BUSINESS PROBLEM (Porcelain|   | S3 PROBLEM (Stacked)   |
|  [4-card reality grid: Tool switching]  |   |  1-col cards           |
+-----------------------------------------+   +------------------------+
| S4 PRODUCT TRANSFORMATION (Obsidian)    |   | S4 TRANSFORMATION      |
|  Fragmented -> Connected -> Clear -> Act|   |  Vertical step rail    |
+-----------------------------------------+   +------------------------+
| S5 FEATURE STORYTELLING (Porcelain)     |   | S5 FEATURES            |
|  10 modules (What/Why/How/Status)       |   |  Accordion / Cards     |
+-----------------------------------------+   +------------------------+
| S6 SAATHI AI WORKFLOW (Obsidian)        |   | S6 SAATHI AI           |
|  Ask -> Interpret -> Cite -> Approve    |   |  Vertical 4-step flow  |
+-----------------------------------------+   +------------------------+
| S7 INDUSTRY SOLUTIONS (Porcelain)       |   | S7 INDUSTRIES          |
|  6 Packs (Retail DEMO + 5 PLANNED)      |   |  2x3 or 1-col cards    |
+-----------------------------------------+   +------------------------+
| S8 HOW IT WORKS (Porcelain Soft)        |   | S8 HOW IT WORKS        |
|  Discover -> Register -> Config -> Run  |   |  Numbered 6-step list  |
+-----------------------------------------+   +------------------------+
| S9 TRUST & GOVERNANCE (Obsidian)        |   | S9 TRUST & GOVERNANCE  |
|  R0-R4 Gate + Payload Hash + Audit      |   |  Stacked policy cards  |
+-----------------------------------------+   +------------------------+
| S10 DEVELOPER ECOSYSTEM (Obsidian Soft) |   | S10 DEVELOPERS         |
|  Frappe | Medusa v2 | Puck | Outbox     |   |  Architecture stack    |
+-----------------------------------------+   +------------------------+
| S11 INVESTOR / COMPANY STORY (Porcelain)|   | S11 COMPANY / INVESTOR |
|  Mission + Wedge + Stage 0-7 Roadmap    |   |  Summary + Link        |
+-----------------------------------------+   +------------------------+
| S12 FINAL CONVERSION CTA (Obsidian)     |   | S12 FINAL CTA          |
|  "Bring your business into one system"  |   |  Stacked 48px CTAs     |
+-----------------------------------------+   +------------------------+
| S13 FOOTER (Obsidian)                   |   | S13 FOOTER             |
+-----------------------------------------+   +------------------------+
```

---

## 2. Section-by-Section Content & Status Spec

1. **S1 — Premium Hero (Obsidian):** Headline *"Your business deserves more than disconnected tools."*, subhead *"One connected workspace for the way your business actually operates."*, Primary CTA `Explore the Platform`, Secondary CTA `Book a Product Walkthrough`. Immediate product preview + lazy-loaded 3D ecosystem (never blocks FCP).
2. **S2 — Real Product Interface Showcase (Obsidian Soft):** Interactive tab switcher displaying genuine Playwright screenshots (`01-dashboard.png` .. `07-preferences.png`) labeled `Interactive Demo Preview` with `Desktop` / `Mobile` frame toggle and readable hotspot callouts.
3. **S3 — Emotional Business Problem (Warm Porcelain):** Shows the operational reality of switching between accounting spreadsheets, chat orders, unverified stock, and informal approvals without fabricating survey stats.
4. **S4 — Product Transformation (Obsidian):** Visualizes `Fragmented workflows → Connected data → Clear visibility → Controlled action` anchored to real UI evidence.
5. **S5 — Feature Storytelling (Warm Porcelain):** Covers all 10 platform modules (**Business Dashboard**, **Sales & Billing**, **Inventory**, **Procurement**, **Orders & Fulfillment**, **Finance**, **Analytics**, **Workforce**, **AI Assistant**, **Integrations**). Every card states: *What it does*, *Why it matters*, *How it works*, and its verified badge (`DEMO`, `PARTIAL`, or `PLANNED`).
6. **S6 — Saathi AI Workflow (Obsidian):** Storyboards `User asks → Assistant interprets → Cites demo records → Prepares draft → Human reviews & approves (R3 Gate)`. Explicitly states scripted demo mode (`DEMO`).
7. **S7 — Industry Solutions (Warm Porcelain):** 6 vertical packs (**Retail & Omnichannel** `DEMO`; **Engineering/EPC**, **Food & QSR**, **Trading & Distribution**, **Manufacturing**, **Services & Agencies** `PLANNED`). Emphasizes shared core adaptation, not a single retail store.
8. **S8 — How It Works (Warm Porcelain Soft):** `Discover → Register → Configure Business → Select Modules → Invite Team → Operate`.
9. **S9 — Trust & Governance (Obsidian):** `R0–R4` risk tiers, SHA-256 canonical payload hash design, RBAC/ABAC, and audit trail — clearly separating client-side `DEMO` enforcement from `PLANNED` server-side controls.
10. **S10 — Developer Ecosystem (Obsidian Soft):** Shows target boundaries (`Frappe/ERPNext`, `Medusa v2`, `Puck`, `GrapesJS`, `Transactional Outbox`, `api-contracts.yaml`) labeled `PLANNED` Stage 1+ architecture.
11. **S11 — Investor / Company Story (Warm Porcelain):** Concise narrative on working codename, Stage 0 progress, wedge discipline, and link to `/investors`.
12. **S12 — Final Conversion CTA (Obsidian):** *"Bring your business into one connected system."* → `Get Early Access` (`/early-access`) & `Book a Product Walkthrough` (`/book-a-demo`).
