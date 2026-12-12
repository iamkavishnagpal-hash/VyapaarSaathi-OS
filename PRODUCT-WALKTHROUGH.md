# Product walkthrough

**For investors:** [Open the investor overview](INVESTOR.md). **For developers:** use this as the public product brief, not as a production architecture specification.

## Follow one order

1. **Storefront.** A customer chooses one hoodie from an example working catalog.
2. **Billing.** The retail demo records a sample bill and shows the updated total.
3. **Stock.** That sale reduces the available stock from six to five. Desktop and phone previews show the same count.
4. **Dispatch.** The order view keeps packing and payment status separate.
5. **Owner review.** A restock draft is held for review. Approval in the demo does not send anything to a vendor.

The animation combines these steps to explain the intended end-to-end experience. Storefront checkout, live payment, and dispatch integrations are not connected.

## What to build toward

- **Build:** Set up a brand and website, or eventually connect an existing storefront, then preview desktop and mobile.
- **Sell:** Keep catalog, point-of-sale billing, orders and stock in sync across channels.
- **Run:** Extend the same records to purchasing, finance, staff and industry-specific jobs such as production batches or tenders.

The retail flow is the first proof point. Website Builder is a review prototype; the other stages should not be presented as shipping until they can be verified.

## Acceptance checks for the retail demo

- A single sale changes the bill and stock once, and both device views agree.
- An order can be paid but still waiting to be packed; neither status overwrites the other.
- Reviewing a restock draft never sends a real supplier request in demo mode.
- Sample records are plainly labeled and the demo can be reset.

[Try the retail demo](https://vyapaarsaathi-os-pwa.vercel.app/#product) · [See industry examples](https://vyapaarsaathi-os-pwa.vercel.app/connected/prototypes/)
