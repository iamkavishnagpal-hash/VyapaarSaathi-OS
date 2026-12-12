# VyapaarSaathi Business OS

<img src="VyapaarSaathi-cover.svg" alt="VyapaarSaathi product vision: build a brand and website, sell and manage stock, and run business operations" width="100%" />

**[Visit the website](https://vyapaarsaathi-os-pwa.vercel.app/)** · [Try the retail demo](https://vyapaarsaathi-os-pwa.vercel.app/#product) · [Investor overview](INVESTOR.md) · [Developer handoff](PRODUCT-WALKTHROUGH.md)

VyapaarSaathi is designed to help a business **build its brand and storefront, sell online or at the counter, and run the work behind each sale** without reconciling separate records by hand.

## From first setup to first sale

<img src="business-pipeline-3d.gif" alt="Product vision: an owner opens VyapaarSaathi, builds a website, sets up a brand, makes a sample POS sale, and sees updated stock and sales totals" width="100%" />

The owner opens VyapaarSaathi, builds a sample website, gives it a brand, and scans a hoodie at the counter. Stock goes from six to five, and the sales summary reflects the sale. The film illustrates the journey: website and branding are previews or planned, while the POS and stock interaction uses sample demo data. [Read the steps without animation](PRODUCT-WALKTHROUGH.md#from-first-setup-to-first-sale).

## What you can try

| Area | Status |
| --- | --- |
| Billing, stock, orders and purchasing | Interactive retail demo with sample data. Scan an item and see the bill and stock change across the desktop and phone previews. |
| Food and manufacturing | [Interactive industry examples](https://vyapaarsaathi-os-pwa.vercel.app/connected/prototypes/), not live operations software. |
| Brand and website | Website Builder preview in the [reviewed website package](VyapaarSaathi-reviewed-website.zip). Customize sample fashion and engineering sites; it does not publish them. Brand tools and marketing are part of the wider vision. |
| ERP and business operations | Broader finance, payroll, projects, tenders and live integrations are planned. |

## Technical evidence

**Source and demo are not production readiness.** The retail prototype uses browser-local data and a scripted assistant. The clean-source baseline records **17/17 retail tests** and **3/4 marketing tests**; both builds passed. The website test failure is a missing screenshot fixture. The checkout quote/receipt mismatch and other pilot blockers remain open.

| Start here | Documents |
| --- | --- |
| What we are building | [Product vision](PRODUCT_VISION.md) · [MVP scope](MVP_SCOPE.md) · [Feature status and audit gaps](FEATURE_STATUS.md) |
| How it would work | [Current vs. target architecture](SYSTEM_ARCHITECTURE.md) · [Data design](DATABASE_DESIGN.md) · [API contracts](API_CONTRACTS.md) |
| Engineering and safety | [Repository map](REPOSITORY_LAYOUT.md) · [Contributing](CONTRIBUTING.md) · [Test results and strategy](TEST_STRATEGY.md) · [Security](SECURITY_MODEL.md) · [Threat model](THREAT_MODEL.md) · [Licenses](OPEN_SOURCE_LICENSES.md) |
| Investor and pilot | [Pilot plan](PILOT_PLAN.md) · [Proposed use of funds](INVESTOR_USE_OF_FUNDS.md) |

## Run the review build locally

Extract [the reviewed website package](VyapaarSaathi-reviewed-website.zip) into a folder called `reviewed`, then run:

```bash
python -m http.server 4174 --directory reviewed
```

Open `http://localhost:4174/`. This static package includes the Website Builder review preview. The [React marketing source](website/src/) is a separate earlier version and does not reproduce this exact build.

## Explore the repository

- [Business OS app source](src/) and [marketing website source](website/)
- [Automated tests](tests/) and [example analytics queries](examples/sql-analytics/)
- [Investor overview](INVESTOR.md) and [public product walkthrough](PRODUCT-WALKTHROUGH.md)
- [Third-party notices](THIRD_PARTY_NOTICES.md)
