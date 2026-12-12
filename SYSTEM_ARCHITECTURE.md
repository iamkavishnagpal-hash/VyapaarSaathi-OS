# System architecture

## Current, verified at source level

The retail workspace ([root manifest](package.json)) and [marketing site](website/package.json) are separate React/Vite frontends. The retail app uses [browser-local state](src/context/RetailContext.jsx), a [business rules adapter](src/services/dataAdapter.js) and synthetic demo records. The [assistant router](src/ai/SaathiAgentRouter.js) is scripted. Client roles, simulated approvals, and example SQL are not operational security or a system of record. The independently hosted marketing build is not evidence of a backend or an exact match to the editable source.

## Target, not implemented

Start with an authenticated **business core** that owns sales, stock movements, staff scope and reconciliation. The PWA would read and write via typed contracts. The admin app, ERP integration, commerce adapters, document processing and assistant workflow have separate planned boundaries. Decide which service owns each record before introducing connectors; no client or assistant should write directly to another service’s data.

The first vertical slice is quote → accepted sale → stock movement → sales summary with a shared source of record. Align this with [data design](DATABASE_DESIGN.md), [contracts](API_CONTRACTS.md) and the [repository migration map](REPOSITORY_LAYOUT.md). Does not disclose operational configuration or assert any deployed server.
