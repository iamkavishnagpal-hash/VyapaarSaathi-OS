# Product Requirements Document (PRD)

**Product owner:** Kavish Nagpal. **Status:** public product specification. Features marked target are not currently shipping.

## Problem and scope

A small physical retailer can sell at the counter, but stock counts, online presence and daily closing live in separate tools. VyapaarSaathi’s first job is to show the owner what sold, the correct remaining stock, and the daily total without manual reconciliation. Set up one store and its staff first. Expand to brand/website publishing and industry-specific workflows only after that proof.

## People and jobs

| Person | Job | What success looks like |
| --- | --- | --- |
| Owner | Set up store, import opening stock, close the day | Can explain and export the total without editing multiple spreadsheets |
| Counter staff | Price, record and correct a sale | Receives a named, reconcilable result and does not create duplicates on retry |
| Inventory staff | Confirm opening counts and inspect corrections | Can trace the location, SKU and reason for each stock movement |

## Requirements and acceptance

| ID | Priority | Requirement | Accept when |
| --- | --- | --- | --- |
| PR-01 | Pilot | Business workspace and authorized location access | An invited staff member sees only allowed records. |
| PR-02 | Pilot | Import a synthetic or approved catalog and opening counts | Preview identifies invalid rows and changed fields. Approval applies the same file once. |
| PR-03 | Pilot | Price and record a POS sale, including mixed tax lines and discounts | The displayed quote equals the saved receipt. Retry does not duplicate the sale. |
| PR-04 | Pilot | Update stock by SKU and location, including returns | A second authorized device shows the same result; history explains the delta. |
| PR-05 | Pilot | Review sales summary and export daily records | Sales and returns reconcile to accepted receipts and exported totals. |
| PR-06 | Later | Preview and publish a branded storefront | Mobile and desktop preview work; publishing is explicit with recovery. Existing preview is not production publishing. |
| PR-07 | Later | Show industry-specific work and connect selected tools | Each pack has its own scenarios, evidence and availability label. |

## Pilot measures and exclusions

Proposed measures: first-sale completion, time to close, sales and stock discrepancies, and errors during onboarding. Capture baselines and agree thresholds before enrollment. No traction, active clients or savings are claimed here. No live payment processing, shipping service, payroll, tender management or full ERP in the first pilot.

[Scope](MVP_SCOPE.md) · [Pilot](PILOT_PLAN.md) · [Feature status](FEATURE_STATUS.md)
