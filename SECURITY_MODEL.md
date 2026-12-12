# Security model

**Current demo:** Synthetic data only. Browser persistence, role selection and draft approval examples do not enforce production access. Do not enter customer details, payment credentials or real purchase records.

**Pilot requirements:** Authenticate staff; authorize reads and writes server-side; derive business scope from trusted membership; default to no access; separate drafts from consequential actions; limit collection and retention; use protected audit records; and rehearse export and recovery. Public docs do not include credentials, deployment details, or production controls that have not been verified.

No certification, penetration test, or production isolation assurance is asserted. See [threat model](THREAT_MODEL.md) and [release gates](MVP_SCOPE.md).
