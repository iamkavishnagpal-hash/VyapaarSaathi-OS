# Database design

**Today:** Retail business data is represented by synthetic collections and browser-local state in [app context](src/context/RetailContext.jsx). [Analytics SQL examples](examples/sql-analytics/) do not represent installed tables. No migration or shared database is verified.

**Proposed model:**

- A business owns locations, staff memberships, catalog variants, and records for those locations.
- Sales contain line snapshots of quantity, amount, currency, discounts and tax. A later catalog change must not change an old receipt.
- Stock movements record the reason and location for every increase, reservation, sale or correction. Availability is derived from reconciled quantities.
- Payment status and order status remain separate; sales summaries derive from accepted records and corrections.

Before release: agree currency precision, tenant ownership, audit fields, reconciliation and retention. Commit sale and stock effects together, make retries safe, and demonstrate backup/export and recovery before pilot use. See [MVP scope](MVP_SCOPE.md).
