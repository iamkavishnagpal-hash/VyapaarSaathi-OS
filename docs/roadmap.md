# Implementation Roadmap & Stage Gates

Progress is governed by verifiable stage gates rather than arbitrary calendar dates.

| Stage | Scope | Status | Completion Gate |
|---|---|---|---|
| **Stage 0** | Canonical repo consolidation, documentation foundation, React 19 + Vite 6 Demo Mode, deterministic state-machine unit tests | `PARTIAL` | Docs linked & verified; P0/P1 UI fixes & browser QA tests passing on `feature/repository-readiness` |
| **Stage 1** | Multi-tenant control plane, Frappe/ERPNext operational core, RBAC/ABAC, immutable audit log, `R0–R4` server-side approval service, transactional outbox | `PLANNED` | Tenant isolation tests, SHA-256 payload binding, and idempotency/DLQ tests pass |
| **Stage 2** | Engineering / EPC Tender-to-Cash vertical slice (tender intake, corrigenda, BOQ, RFQ, DPR/MB, RA billing) | `PLANNED` | End-to-end test packet with anonymised tender/BOQ/RA-bill fixtures passes |
| **Stage 3** | Six core agents (`ARJUN`, `MAYA`, `NETRA`, `CHANAKYA`, `PHANTOM`, `DHRUV`) + typed tools + prompt-injection & red-team suite | `PLANNED` | All AI outputs cite source records; `R3/R4` forbidden-action tests pass |
| **Stage 4** | Medusa v2 commerce service, atomic stock reservation contract with ERPNext, POS/marketplace reconciliation | `PLANNED` | Concurrent checkout & duplicate webhook idempotency tests pass |
| **Stage 5** | Puck React storefront builder, isolated GrapesJS HTML/email workspace, existing-site connectors | `PLANNED` | Draft/preview/publish workflow with version rollback verified |
| **Stage 6** | ComfyUI hybrid AI media studio & inference credit governance | `PLANNED` | Product-fidelity validation & cost-cap enforcement verified |
| **Stage 7** | Manufacturing pack, enterprise SSO/Keycloak, Business Federation SDK & partner adapters | `PLANNED` | Partner OpenAPI/webhook contract tests & dedicated deployment drills pass |
