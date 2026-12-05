# User Journeys & Conversion Flows — VyapaarSaathi Website

---

## 1. Primary Personas & Journeys

### A. Merchant / Business Owner Journey
1. **Entry (`/`):** Sees `"Your business deserves more than disconnected tools"` + real Command Centre preview (`Interactive Demo Preview`).
2. **Recognition (Problem → Transformation):** Identifies with tool-switching across billing, WhatsApp, stock spreadsheets, and approvals.
3. **Evaluation (`/features`, `/solutions/retail` or `/solutions/engineering`):** Reviews real demo screens and checks whether their industry workflow fits.
4. **Trust Check (`/platform`, Section 8):** Confirms `R0–R4` human approval gates ensure AI never sends POs or payments without sign-off.
5. **Conversion (`/book-a-demo` or `/early-access`):** Books a walkthrough or joins the pilot waitlist.

### B. Investor & Strategic Partner Journey
1. **Entry (`/` → `/investors`):** Evaluates category clarity (*Universal Business Execution OS*), wedge strategy (`Retail` interactive demo → `EPC` backend pilot), and honest Stage 0 status.
2. **Architecture Credibility (`/platform`):** Sees disciplined source-of-truth boundaries (Frappe/ERPNext + Medusa v2 + Puck + Outbox) rather than reinvented ledgers.
3. **Conversion (`/contact` or `/book-a-demo`):** Initiates partnership or diligence conversation.

### C. Developer & Technology Partner Journey
1. **Entry (`/` → `/developers`):** Inspects bounded contexts, `R0–R4` policy engine, SHA-256 payload hash binding, and transactional outbox contract.
2. **Verification (`/resources`):** Reviews documented `api-contracts.yaml` and system architecture specs, clearly noting backend services are `PLANNED` (Stage 1+).

---

## 2. Key Conversion & Boundary Flows

### Flow 1: Demo Walkthrough Request (`/book-a-demo`)
- **Inputs:** Name, Business Email, Company Name, Industry (6 packs + Other), Business Size (`1–10`, `11–50`, `51–200`, `200+`), Contact Preference (`Email`, `Phone/WhatsApp`, `Video Call`), Brief Requirements.
- **Validation:** Client-side schema validation + accessible inline errors.
- **Submission Boundary:** Because no CRM backend is wired in Stage 0, submitting validates and displays an **honest Demo/Preview confirmation** summarizing the request payload without storing PII in `localStorage` or claiming an automated calendar booking occurred.

### Flow 2: Early Access Intake (`/early-access`)
- **Inputs:** Name, Email, Business Name, Industry, Intended Use Case.
- **Submission Boundary:** Same transparent integration-boundary pattern; offers immediate link to explore the local React Demo Workspace documentation.

### Flow 3: Future Business Registration Boundary (`/how-it-works` → `app.vyapaarsaathi.com`)
- **Flow:** `Discover → Register → Configure Business → Select Modules → Invite Team → Operate`.
- **Milestone B Rule:** No fake login or fake tenant registration inside `website/`. The website links cleanly to `/early-access` until Stage 1 multi-tenant control plane is built.
