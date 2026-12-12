# Repository layout: current paths and target

The structure below is the migration target, not a claim that every service exists. No empty service directories or duplicate code are added to imply delivery. Existing paths stay in place while the documented gaps are resolved.

| Target | Current source or first move |
| --- | --- |
| `apps/web-pwa/` | Root [retail app source](src/), build config and app entry. Keep route behavior and deployment mapping stable during migration. |
| `apps/admin/` | Planned. Confirm dedicated admin workflow before extracting it. |
| `services/business-core/` | Planned. Current browser state is not a server; implement durable sales and stock first. |
| `services/ai-orchestrator/`, `services/document-intelligence/`, `services/integration-gateway/` | Planned. In-browser assistant routing is a demonstration. |
| `frappe-apps/business_os/` | Planned. Evaluate after selecting system of record; no live dependency currently claimed. |
| `packages/ui/`, `packages/shared-types/`, `packages/api-client/` | Extract only once real consumers share them; publish versioned contracts before building the client. |
| `infrastructure/docker/`, `infrastructure/ci-cd/`, `infrastructure/monitoring/` | Target structure; current project has a root Vite/Vercel setup, not this infrastructure. |
| `docs/{product-requirements,architecture,security,api-contracts,investor}/` | Current [docs](docs/) plus reviewed public evidence indexed in the [README](README.md). |
| `tests/{unit,integration,e2e,load}/` | Current [root tests](tests/) and [marketing tests](website/tests/). Add separate gates as each suite exists. |

The [marketing site source](website/) is independent of the PWA. Keep a distinct marketing app if it moves under `apps/`. Retain historical Retail OS directories until separately reviewed; do not treat them as deployment targets.

## Migration gates

1. Capture the existing root and marketing build/test baselines; document current runtime entry points.
2. Move the web PWA in one mechanical PR with import and deployment updates. Verify both builds, route parity, and clean-clone scripts before merging. Keep deployment unchanged until staging proves parity.
3. Move tests and docs as their new entry points land; update relative links with each move.
4. Add each planned service only alongside code, an owner, tests and an explicit availability status.

Top-level project licensing needs an owner decision. [Third-party notices](THIRD_PARTY_NOTICES.md) are not a project license.
