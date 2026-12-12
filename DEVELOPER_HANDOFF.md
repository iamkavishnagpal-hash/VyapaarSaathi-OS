# Developer handoff

**Product owner and sponsor: Kavish Nagpal.** This is the build brief for the GitHub project. Start here; the architecture below is a target, not a deployed application.

## What the product must do

An owner opens VyapaarSaathi, sets up their business, builds a website and brand, makes a counter sale, and sees the right stock and sales figures. Preserve the green and ivory identity and the existing public product story. Use plain language; make phone and desktop screens distinct. Position the broader platform for Indian and global businesses without claiming worldwide tax compliance or existing integrations.

## Build order

| Order | Owner job | Developer deliverable | Acceptance |
| --- | --- | --- | --- |
| 01 | Set up a store | Business, location and staff scope; product and opening-stock import | Each user sees only authorized records; errors name the row and field; no partial import surprises |
| 02 | Make a sale | One quote/receipt rule, sale ledger, stock movement | Mixed tax and discount totals match exactly; retries do not double-charge or reduce stock twice |
| 03 | Close the day | Sales total, returns and available stock by location | Export reconciles to the underlying records and an authorized second device sees the same result |
| 04 | Launch a brand and site | Website and brand previews, deliberate publish flow, accessible templates | Responsive preview, clear no-publish state, review and rollback before live publishing |
| 05 | Add industry depth | Retail, food and manufacturing workflows; then evaluate ERP, HR, payroll and tenders | Each pack earns its own test and availability status |

The first retail pilot is **01–03**. Website/Brand Studio remains preview or planned until publication is proven. Shipping and logistics services are not in scope. External integrations and document/assistant features begin read-only or draft-only, and cannot initiate transactions.

## How to work from this repository

1. [Product vision](PRODUCT_VISION.md) and [MVP scope](MVP_SCOPE.md): read the user jobs and exclusions.
2. [Architecture](SYSTEM_ARCHITECTURE.md), [stack decisions](TECH_STACK.md), and [data pipeline](DATA_PIPELINE.md): understand the system and data boundaries before implementing.
3. [Folder ownership](REPOSITORY_BLUEPRINT.md) and [API contracts](API_CONTRACTS.md): use the target paths and interfaces when code for a component is added.
4. [Feature status](FEATURE_STATUS.md) and [test strategy](TEST_STRATEGY.md): show repeatable evidence, known gaps and the status for the exact behavior.
5. [Developer setup](DEVELOPER_GUIDE.md) if inspecting the existing prototype. [Roadmap](ROADMAP.md) and [pilot plan](PILOT_PLAN.md) for release gates.

Use [Contributing](CONTRIBUTING.md). Choose defaults explicitly in each PR; ask Kavish only for decisions that affect product scope, access, licensing or spending. Keep unapproved pricing, founder notes, field data, credentials and environment details out of the public repo.

**Kavish Nagpal**  
Founder · Product Vision & Architecture
