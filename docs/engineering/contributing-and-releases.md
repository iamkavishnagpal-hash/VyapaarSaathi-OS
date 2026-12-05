# Contributing & Release Process

## Branch & Git Discipline
- Never commit directly to `main`.
- Create feature branches from `main` (e.g., `feature/<topic>` or `fix/<issue>`).
- Keep commits small, descriptive, and scoped to one logical change.
- Do not delete legacy archive directories (`RETAIL OS 1.0`, `RETAIL OS 2.0`) without explicit founder approval and hash verification.

## Pre-PR Checklist
1. `npm run lint` passes with `0` errors.
2. `npm test` passes all unit/regression tests.
3. `npm run build` completes cleanly without Vite bundling errors.
4. Any new feature or status change is reflected honestly in [../status-matrix.md](../status-matrix.md) (`IMPLEMENTED`, `DEMO`, `PARTIAL`, `PLANNED`, `BLOCKED`).
5. No secrets, `.env` credentials, or real customer PII are included.
