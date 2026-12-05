# Data Ownership, Multi-Tenancy & Event Boundaries

Every business record in VyapaarSaathi Business OS has **one declared system of record**. Services never perform cross-service database writes.

## 1. Canonical Ownership Matrix

| Domain | System of Record | Database / Storage | Cross-Service Contract |
|---|---|---|---|
| **Legal Entities, GL, GST, Projects, Procurement** | Frappe + ERPNext (`PLANNED`) | MariaDB (site-per-tenant) | REST / Outbox events |
| **Master Stock Ledger & Valuation** | Frappe + ERPNext (`PLANNED`) | MariaDB | Soft reservations from Medusa commit against ERPNext |
| **Storefront Cart, Checkout & Commerce Session** | Medusa v2 (`PLANNED`) | PostgreSQL | Emits `order.placed` over transactional outbox |
| **Structured Storefront Pages** | Puck (`PLANNED`) | Object / JSON schema | Never shares page records with GrapesJS |
| **Standalone HTML / Email Templates** | GrapesJS (`PLANNED`) | Object / HTML | Isolated from Puck storefront pages |
| **Media Processing & Creative Jobs** | ComfyUI (`PLANNED`) | MinIO / S3 | Async job queue with cost estimation |
| **Proposed Actions, Risk Gate & Approvals** | Vyapaar Orchestrator (`PLANNED`) | Orchestrator store | Canonical payload hash + immutable audit log |
| **Demo Mode State (Current Prototype)** | Browser `localStorage` (`DEMO`) | `vs_demo_v2_*` keys | Preferences (`ros_*`) stored separately |

## 2. Multi-Tenancy & Isolation
- **Target Tenancy Model**: Site-per-tenant database isolation for Frappe/ERPNext, tenant-scoped MinIO/S3 prefixes, and server-derived `tenant_id` from authenticated session membership (never trusted from browser input).
- **Event Envelope**: All outbox events carry `event_id`, `event_type`, `schema_version`, `tenant_id`, `legal_entity_id`, `aggregate_type`, `aggregate_id`, `occurred_at`, `correlation_id`, `causation_id`, `idempotency_key`, and `actor`.
- **Idempotency**: Retryable writes require an `Idempotency-Key` header (`docs/architecture/api-contracts.yaml`).
