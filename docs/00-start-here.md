# Start Here — VyapaarSaathi Business OS

**VyapaarSaathi Business OS** (*working codename*) is an adaptive, multi-tenant Business Execution Operating System designed for Indian businesses. Its core promise is simple: **"One platform. Your entire business."**

Right now, this repository contains:
1. A **React 19 + Vite 6 interactive front-end prototype** (`src/`) demonstrating the **Retail & Omnichannel** pack using **Northstar Streetwear — Demo Workspace** (`localStorage` + deterministic client-side state machines).
2. A **canonical product, architecture, security, and engineering specification** (`docs/`) covering the target backend (Frappe/ERPNext, Medusa v2, Puck, GrapesJS, ComfyUI, the six core agents, and `R0–R4` approval gating).

---

## Choose Your Reading Path

### For Product Evaluators & Investors
1. [Investor One-Pager](investor/one-pager.md) — Problem, positioning, current stage, and differentiation.
2. [5-Minute Demo Script](investor/demo-script.md) — Step-by-step walkthrough of the 5 live client-side demo jobs.
3. [Honest FAQ](investor/faq.md) — Direct answers on what is built vs. planned.
4. [Industry Packs Strategy](industry-packs.md) — How Retail, Food, Distribution, Manufacturing, Services, and Engineering/EPC share one core.

### For Product Managers & Designers
1. [Product Brief](product-brief.md) — Vision, problem statement, target customers, and value proposition.
2. [Feature Catalogue](feature-catalogue.md) — Module-by-module breakdown with inputs, outputs, dependencies, and status.
3. [User Journeys](user-journeys.md) — Store Owner, Staff, Accountant, and EPC Estimator workflows.
4. [Roadmap](roadmap.md) — Gated stages from Stage 0 (current) through Stage 7.

### For Engineers & Architects
1. [Development Setup](engineering/development-setup.md) — Local install, scripts, tests, and environment assumptions.
2. [System Architecture](architecture/system-architecture.md) — Service topology and boundaries.
3. [Data Ownership & Tenancy](architecture/data-ownership.md) — Canonical systems of record, outbox, and idempotency.
4. [Agent Orchestration](architecture/agent-orchestration.md) — `ARJUN`, `MAYA`, `NETRA`, `CHANAKYA`, `PHANTOM`, `DHRUV`.
5. [Approval & Policy Engine](architecture/approval-and-policy-engine.md) — `R0–R4` risk tiers and SHA-256 payload binding.
6. [OpenAPI 3.1 Contract](architecture/api-contracts.yaml) — Planned REST endpoints.
7. [Status Matrix](status-matrix.md) & [Known Issues](engineering/known-issues.md) — Truthful audit of the codebase today.
