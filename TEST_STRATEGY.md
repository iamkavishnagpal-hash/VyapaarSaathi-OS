# Test strategy and baseline

Source baseline: `4e1c8d7`. App and marketing source were compared to the unchanged source snapshot `651768d` for PRs through #8. Tests and builds below were run against an isolated source export using available installed dependencies, not a fresh dependency installation or production test. Node 24.24.0.

| Check | Observed |
| --- | --- |
| Root `npm test` | 17 passed, 0 failed. |
| Root `npm run build` | Passed; Vite reported a large chunk warning. |
| `cd website && npm test` | 3 passed, 1 failed: the tracked export does not include the gallery screenshot fixtures. |
| `cd website && npm run build` | Passed. A bundle build does not prove the screenshot assets are present. |
| New public documentation links | Relative destinations checked against the source export plus this documentation change. |
| Pilot end-to-end, integration, load and security controls | Not verified; planned gates below. |

## How to reproduce

From a clean checkout, run `npm ci`, then `npm test` and `npm run build`. For the separate marketing project use the declared dependencies in [website/package.json](website/package.json), then run its test and build scripts. The marketing project does not include a tracked lockfile at this baseline. Do not treat the current missing-fixture failure as an exception to hide.

## Next test layers

| Layer | First acceptance cases |
| --- | --- |
| Unit | Quote/receipt equality for mixed tax rates, discounts, rounding and empty carts; derived inventory metrics with empty and sample data. |
| Integration | Durable writes, concurrent stock changes, retry without duplicate sale, tenant isolation and record reconciliation. |
| End-to-end | Import catalog, staff signs in, sale commits once, second authorized device sees the new stock, receipt agrees with sales totals. Test mobile keyboard and accessible labels. |
| Load and recovery | Agree demand targets with the pilot; validate latency, failed writes, restore, rollback and operational alerts before real data. |
| Documentation | Fail on broken public links. Historical docs currently reference missing architecture, tender and screenshot material; restore reviewed assets or update those links in a separate source change. |

[Feature status](FEATURE_STATUS.md) · [Pilot scope](MVP_SCOPE.md)
