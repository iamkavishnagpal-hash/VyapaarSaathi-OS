# VyapaarSaathi Business OS

<img src="VyapaarSaathi-cover.svg" alt="VyapaarSaathi: billing, stock, orders and purchasing in one workspace" width="100%" />

**[Open the live website](https://vyapaarsaathi-os-pwa.vercel.app/)** · [Try the retail demo](https://vyapaarsaathi-os-pwa.vercel.app/#product) · [Try industry examples](https://vyapaarsaathi-os-pwa.vercel.app/connected/prototypes/)

VyapaarSaathi helps retail teams record a sale, see what stock is left, track the order and review what to reorder. The goal is to cut the work of reconciling a till, spreadsheets and order messages by hand.

## What works today

| Area | What you can try |
| --- | --- |
| Billing and stock | Scan a sample hoodie. The bill and available stock update in the desktop and phone views. |
| Orders and purchasing | Check packing and payment status separately. Review a suggested reorder before approving it in the demo. Nothing is sent to a supplier. |
| Connected Business | Follow a sample order from a storefront through inventory and finance. |
| Industry examples | Try a retail sale, a food order from kitchen to pickup, or a manufacturing batch from materials to quality check. |
| Website Builder | The reviewed build in this repository includes fashion store and engineering portfolio templates. Add a name and colours, add a collection or project, and preview on desktop and phone. It does not publish a store. |

The demos use sample data. No payment, live supplier order or storefront is created. Live channel connections, payroll, tender handling and broader back-office services are planned, not available here.

## Review the website build

Download [the reviewed website package](VyapaarSaathi-reviewed-website.zip), extract it, then serve the extracted folder locally:

```bash
python -m http.server 4174 --directory reviewed
```

Open `http://localhost:4174/`. The package reproduces the published layout and includes the newer Website Builder prototype for review. It contains the static release files and editable HTML, CSS and JavaScript for the add-ons. The earlier React source is still in [website/src](website/src/) and is not identical to the reviewed build.

## Product and technical notes

- [Product brief](docs/product-brief.md) and [industry packs](docs/industry-packs.md).
- [Investor overview](INVESTOR.md) and [retail demo script](docs/investor/demo-script.md).
- [Data ownership](docs/architecture/data-ownership.md), [security model](docs/security/threat-model.md), and [current status](docs/status-matrix.md).
- [Third-party notices](THIRD_PARTY_NOTICES.md).
