# Contributing

Start with [feature status](FEATURE_STATUS.md) and the [repository map](REPOSITORY_LAYOUT.md). The project is public for review. No repository-wide license grant is asserted; see [license status](OPEN_SOURCE_LICENSES.md) before distributing or reusing code.

- Open one review branch per change. Describe the user job, the checks run, and what remains unverified.
- Use synthetic data. Do not commit credentials, real customer records, private architecture or operational references.
- Run `npm ci`, `npm test`, and `npm run build` from the root. The marketing project has a separate `package.json` under `website/`; check that project's build separately for any change there.
- Update [feature status](FEATURE_STATUS.md) only when the associated behavior and evidence change. A passing demo test does not make a backend production-ready.
- Do not move app paths without updating imports, tests and deployment configuration in the same reviewed change. Production release is a separate step.
