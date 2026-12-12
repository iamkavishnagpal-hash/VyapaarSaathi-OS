# Data pipeline and curated imports

**Proposed workflow.** Applies to approved catalog CSVs, curated datasets and later partner feeds. Use synthetic examples in public. The browser demo does not provide this production pipeline.

```mermaid
flowchart LR
  SRC["CSV or approved source"] --> RAW["Restricted raw staging"]
  RAW --> CHECK["Validate source and map columns"]
  CHECK --> BAD["Reject or quarantine invalid rows"]
  CHECK --> PRE["Preview diffs and validation report"]
  PRE --> OK["Authorized approval for this import version"]
  OK --> CORE["Business Core"]
  CORE --> PG[("PostgreSQL: catalog, stock, lineage")]
  PG --> VIEWS["Workspace and reporting"]
  RAW -.-> OBJECT["Private source-file storage"]
```

## Data contract

| Step | Required behavior |
| --- | --- |
| Intake | Record approved source, rights/consent basis, version and import identifier. Reject unsupported files and unnecessary personal data. |
| Normalize | Map stable external IDs to target SKUs, normalize units/currency, validate required fields and dates, detect duplicates and missing references. Never silently invent tax or quantity. |
| Inspect | Show accepted, rejected and changed rows with a dry run. Give nontechnical reasons. Preserve source and transformation versions for traceability. |
| Approve and apply | Bind the approval to the exact file and mapping version. Apply through the core; imports cannot bypass stock movements or direct-write sales. Stable import IDs make safe retry possible. |
| Reconcile | Compare accepted counts, quantities and totals to source; provide a rejection export that does not expose other tenants. Correct ledger activity with compensating records, not history edits. |
| Retain and delete | Limit raw retention and access; support review and authorized deletion in line with policy. Log scoped metadata, not private file contents. |

**Minimum tests:** malformed rows, duplicate file and SKU codes, missing units, unauthorized source, zero vs blank quantity, rollback or compensating movement, same result on retry, conservation of opening stock, and no overwrite by another tenant.

Use fixture data for integration tests. Do not send customer data to a third-party processor until its access, retention and terms are reviewed. See [security](SECURITY_MODEL.md), [test strategy](TEST_STRATEGY.md), and [database design](DATABASE_DESIGN.md).
