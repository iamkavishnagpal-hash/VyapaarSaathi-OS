# Developer repository blueprint

The tree is the implementation map, not a list of live apps. This handoff does not move the existing prototype, launch infrastructure or add empty replicas.

```text
business-os/
  apps/
    web-pwa/                         # owner and staff experience
    admin/                           # scoped configuration, access and import review
  services/
    business-core/                   # quote, sales, stock and reporting ownership
    ai-orchestrator/                 # later: drafts and suggestions, no direct writes
    document-intelligence/           # later: extract with provenance and human review
    integration-gateway/             # later: adapters, deduplication and mapping
  frappe-apps/
    business_os/                     # optional ERP adapter after validation
  packages/
    ui/                              # shared components used by two real consumers
    shared-types/                    # domain types and public event schemas
    api-client/                      # generated or typed from versioned contracts
  infrastructure/
    docker/                          # reproducible local environment
    ci-cd/                           # checks before staged release
    monitoring/                      # synthetic checks and operational runbooks
  docs/
    product-requirements/
    architecture/
    security/
    api-contracts/
    investor/
  tests/
    unit/
    integration/
    e2e/
    load/
  README.md
  CONTRIBUTING.md
  LICENSE                            # only after owner selects license
```

## Rules for adding real directories

- Start with `apps/web-pwa` and `services/business-core` when backed by code and a tested vertical slice. Leave admin, ERP, AI and integration work planned until implementation is approved. Retain [current paths](REPOSITORY_LAYOUT.md) until a reviewed clean-clone migration proves parity.
- App packages depend on public contract types and clients, not service internals. Service internals own persistence. Third-party adapters never write business tables.
- Shared packages must have a second real consumer and an owner. Test folders contain actual checks; a load suite is not claimed until there is a repeatable test target.
- Link each change to requirements, source, tests and known gaps in [Feature Status](FEATURE_STATUS.md). No production proof by folder count.

[Developer handoff](DEVELOPER_HANDOFF.md) · [System architecture](SYSTEM_ARCHITECTURE.md)
