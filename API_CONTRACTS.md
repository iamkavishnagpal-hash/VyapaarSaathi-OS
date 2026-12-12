# API contracts

**Design only.** The [browser adapter](src/services/dataAdapter.js) is not a network API. No deployed base URL, authentication format or service guarantee is claimed.

| Planned operation | Contract |
| --- | --- |
| Quote a sale | Accept item identity and quantity; return priced lines, discount, tax and total from the same rules used to save the sale. |
| Record a sale | Accept an agreed quote/version and retry identity; return stable sale ID, receipt totals and stock outcome. Repeated requests cannot duplicate the sale. |
| Read stock and sales summary | Return scoped location and date-range data. No cross-business records. |
| Register a stock correction | Accept reason and quantity; return an auditable movement and current totals. |
| Prepare a purchase draft | Return the draft for review; does not send a supplier request. |

Define versioning, validation and predictable invalid/unauthorized/conflict outcomes before adding clients. Publish an implementation-generated contract only when endpoints exist and tests confirm their behavior.
