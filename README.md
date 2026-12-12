# VyapaarSaathi Business OS

<img src="VyapaarSaathi-cover.svg" alt="VyapaarSaathi product vision: build a brand and website, sell and manage stock, and run business operations" width="100%" />

**[Visit the website](https://vyapaarsaathi-os-pwa.vercel.app/)** · [Try the retail demo](https://vyapaarsaathi-os-pwa.vercel.app/#product) · [Investor overview](INVESTOR.md) · [Developer handoff](PRODUCT-WALKTHROUGH.md)

VyapaarSaathi is designed to help a business **build its brand and storefront, sell online or at the counter, and run the work behind each sale** without reconciling separate records by hand.

## Follow one order

<img src="business-pipeline-3d.gif" alt="Illustrated walkthrough: a sample order moves from the storefront to billing, stock, dispatch, and owner review" width="100%" />

A sale is recorded, available stock drops from six to five, the order goes to packing, and the owner reviews a restock draft. The animation illustrates the product idea; it does not show a live checkout or a supplier order. [Read the steps without animation](PRODUCT-WALKTHROUGH.md#follow-one-order).

## What you can try

| Area | Status |
| --- | --- |
| Billing, stock, orders and purchasing | Interactive retail demo with sample data. Scan an item and see the bill and stock change across the desktop and phone previews. |
| Food and manufacturing | [Interactive industry examples](https://vyapaarsaathi-os-pwa.vercel.app/connected/prototypes/), not live operations software. |
| Brand and website | Website Builder preview in the [reviewed website package](VyapaarSaathi-reviewed-website.zip). Customize sample fashion and engineering sites; it does not publish them. Brand tools and marketing are part of the wider vision. |
| ERP and business operations | Broader finance, payroll, projects, tenders and live integrations are planned. |

## Run the review build locally

Extract [the reviewed website package](VyapaarSaathi-reviewed-website.zip) into a folder called `reviewed`, then run:

```bash
python -m http.server 4174 --directory reviewed
```

Open `http://localhost:4174/`. This static package includes the Website Builder review preview. The [React marketing source](website/src/) is a separate earlier version and does not reproduce this exact build.

[Third-party notices](THIRD_PARTY_NOTICES.md)
