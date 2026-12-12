# Tech stack and database decisions

**Recommendation, not an assertion that these services exist.** Use the lowest-complexity architecture that can keep a shop's sale, stock, receipt and report consistent.

| Layer | First choice | Reason / revisit trigger |
| --- | --- | --- |
| Web PWA and admin | React + TypeScript, Vite; shared accessible UI as a need emerges | The existing React demo proves interaction direction, not production maturity. Keep TypeScript and shared packages as planned for the new implementation. |
| Business API | TypeScript service, versioned HTTP JSON contracts, one deployable business core initially | Sale, tax, inventory and tenant access are closely related. Do not split them into network services just to match a folder tree. |
| Operational data | PostgreSQL with relational tables, constraints and transactions | Receipts and stock movements must reconcile and write together. Store prices and tax as exact values with explicit currency and rounding. |
| Semi-structured rows | PostgreSQL JSONB for staged source metadata or optional product attributes | Promote query-critical fields to typed columns. Do not put ledger math or access policy into opaque JSON. |
| Documents and media | Object storage with private access; relational metadata and lineage in PostgreSQL | Originals are not database rows; keep import previews and derived text distinct. |
| Search and analytical reads | Start with SQL queries and indexes; add a read model or search service only after measured need | The ledger remains authoritative. No separate NoSQL database for MVP. |
| Background jobs | Start with a persisted work queue or outbox in the core after synchronous sale correctness is tested | Durable side effects and retries; no external sends in the browser demo. |
| ERP and integrations | Evaluate Frappe/ERPNext and commerce adapters after the pilot proves what must sync | Pin supported versions and database compatibility for that product independently. No shared-table writes or unverified compatibility claim. |
| CI and runtime | Pin runtimes, build from a clean checkout, run DB integration tests, stage deploys separately | Containers and monitoring are planned; no cloud topology or credentials in public docs. |

## SQL vs NoSQL

PostgreSQL is the default source of record. Store business, membership, location, product variants, quotes, sales, sales lines, stock movements and import provenance relationally. Use JSONB for variable fields while their shape is evolving. Revisit a document store only if a measured workload cannot reasonably be served by SQL and JSONB and its access, retention and backup model is understood. A new data source does not automatically require a new database.

References: [PostgreSQL transactions](https://www.postgresql.org/docs/current/transaction-iso.html) · [PostgreSQL JSONB](https://www.postgresql.org/docs/current/datatype-json.html). See [import design](DATA_PIPELINE.md) and [public database model](DATABASE_DESIGN.md).
