# MVP scope

## The retail pilot

Support a single participating store and its staff: sign in, bring in a small catalog and opening stock, quote and record a counter sale, show its stock movement and sales totals, and export the records for reconciliation. The existing client-side demo is a test bed, not this pilot.

| Release gate | Acceptance evidence |
| --- | --- |
| Durable business records | A sale survives browser reset and is visible to a second authorized device |
| Store and staff separation | A member can see only the stores they belong to; permissions tested on the server |
| Billing consistency | Quote, saved sale, receipt and report agree for mixed tax rates and rounding; retries do not post twice |
| Stock and reporting | Available stock and sales totals derive from records, including returns and corrections |
| Recovery | Export and restore tested against an agreed sample dataset; rollback exercised |
| Onboarding | Staff can import a small catalog, correct rejected rows and complete a sale with guidance |

Website publishing, live third-party integrations, production AI actions, multi-country tax compliance, payroll, tenders and business-wide ERP rollout are out of this pilot. Do not use real customer data or financial transactions until pilot controls and operating permissions are reviewed.

[Feature status](FEATURE_STATUS.md) · [Test strategy](TEST_STRATEGY.md)
