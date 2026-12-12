# Threat model

Public design summary, not a penetration test or a description of operational infrastructure.

| Risk | Required control | Pilot evidence |
| --- | --- | --- |
| Unauthorized business access | Server-side membership and authorization on reads and writes | Isolation and revoked-user tests |
| Repeated or conflicting stock writes | Atomic movements, versioning and safe retries | Duplicate and concurrency tests with reconciliation |
| Accidental exposure of customer data | Collect only necessary fields; control export and retention | Masked test fixtures and review of allowed exports |
| Modified or unapproved business action | Separate draft and execution, confirm the exact version with an authorized user | Updated draft requires review; audit record matches outcome |
| Untrusted documents and connector content | Treat external content as data; validation and narrow permissions | Invalid-input rejection and no unauthorized actions |
| Service or data loss | Recoverable backups, scoped monitoring and operational owner | Restore and rollback exercise |

No production safeguards are certified by the client demo. See [security model](SECURITY_MODEL.md).
