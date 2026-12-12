# Technical Requirements Document (TRD)

**Status:** target design. Data, acceptance and run constraints for implementing PR-01 through PR-05. See [PRD](PRD.md).

## Boundaries

The web PWA talks to one authorized Business Core API. PostgreSQL is the proposed ledger. A real sale and stock movement commit together. No browser, integration adapter or assistant writes directly to the database. The current browser demo is not this backend.

| ID | Requirement | Verification |
| --- | --- | --- |
| TR-01 | Derive tenant and location scope on the server, validate all reads and writes | Integration tests allow eligible staff and deny cross-business lookups and writes. |
| TR-02 | Use one versioned pricing rule for quote/receipt; amount and currency explicit | Unit cases cover mixed taxes, discounts, rounding and returns. Compare UI total and saved receipt in end-to-end tests. |
| TR-03 | Sale and stock movements atomic; retries cannot create duplicates | Concurrency tests assert one receipt and one location-scoped delta. Failed commits produce neither effect. |
| TR-04 | Import has preview, typed row validation, explicit apply and provenance | Retry the approved sample batch; ledger totals and accepted/rejected row counts reconcile. |
| TR-05 | Sales summary is computed from committed records and corrections | Verify filtered report equals receipt and export totals across dates and locations. |
| TR-06 | Preserve accessibility, recovery and verifiable builds | Keyboard and narrow mobile checks, redacted logs, clean builds and a tested restore. Agree load and latency targets before pilot rather than inventing targets here. |

## Delivery gates

1. Unit tests for pricing, normalization and stock calculations.
2. Integration tests against isolated PostgreSQL fixtures. No production data.
3. End-to-end staff sign-in, approved import, sale, corrected stock and daily report.
4. Restore test plus safety and acceptance review before any real records enter the pilot.

Design references: [Architecture](SYSTEM_ARCHITECTURE.md), [Data design](DATABASE_DESIGN.md), [API boundaries](API_CONTRACTS.md), [Data pipeline](DATA_PIPELINE.md), [Security](SECURITY_MODEL.md), [Testing](TEST_STRATEGY.md).
