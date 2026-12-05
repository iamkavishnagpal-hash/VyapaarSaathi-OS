// Configurable verified public contact email. Leave empty until a real address is supplied.
export const PUBLIC_CONTACT_EMAIL = "";

export const NAV_LINKS = [
  { label: "Platform", path: "/platform" },
  { label: "Features", path: "/features" },
  { label: "Solutions", path: "/solutions" },
  { label: "Developers", path: "/developers" },
  { label: "Company", path: "/company" },
  { label: "Investors", path: "/investors" }
];

export const FOOTER_COLUMNS = [
  {
    heading: "Platform",
    links: [
      { label: "Platform Overview", path: "/platform" },
      { label: "Features", path: "/features" },
      { label: "How It Works", path: "/how-it-works" },
      { label: "Pricing", path: "/pricing" }
    ]
  },
  {
    heading: "Solutions",
    links: [
      { label: "Retail & Omnichannel", path: "/solutions/retail" },
      { label: "Engineering / EPC", path: "/solutions/engineering" },
      { label: "Food & QSR", path: "/solutions/food" },
      { label: "Trading & Distribution", path: "/solutions/distribution" },
      { label: "Manufacturing", path: "/solutions/manufacturing" },
      { label: "Services & Agencies", path: "/solutions/services" }
    ]
  },
  {
    heading: "Developers & Company",
    links: [
      { label: "Developers", path: "/developers" },
      { label: "Resources", path: "/resources" },
      { label: "Company", path: "/company" },
      { label: "Investors", path: "/investors" }
    ]
  },
  {
    heading: "Connect & Legal",
    links: [
      { label: "Book a Walkthrough", path: "/book-a-demo" },
      { label: "Get Early Access", path: "/early-access" },
      { label: "Contact", path: "/contact" },
      { label: "Privacy", path: "/privacy" },
      { label: "Terms", path: "/terms" }
    ]
  }
];

export const SCREENSHOT_PREVIEWS = [
  {
    id: "dashboard",
    label: "Command Centre",
    route: "/dashboard",
    status: "DEMO",
    src: "/screenshots/01-dashboard.png",
    alt: "VyapaarSaathi Owner Command Centre showing synthetic Northstar Streetwear demo KPIs in INR",
    caption: "Unified operational pulse across today's sales, pending actions, low-stock SKUs, and business pack selection.",
    hotspots: ["INR KPI Drill-down", "Action Center Alerts", "Industry Pack Switcher"]
  },
  {
    id: "inventory",
    label: "Inventory",
    route: "/inventory",
    status: "DEMO",
    src: "/screenshots/02-inventory.png",
    alt: "VyapaarSaathi Inventory by Location showing On-Hand, Reserved, and Available stock",
    caption: "Location-level stock tracking separating On-Hand, Reserved, In-Transit, and Available units.",
    hotspots: ["Location Filters (NS-DEL / NS-BLR / NS-WH1)", "Available = On-Hand - Reserved"]
  },
  {
    id: "orders",
    label: "Order Center",
    route: "/orders",
    status: "DEMO",
    src: "/screenshots/03-orders.png",
    alt: "VyapaarSaathi Order-to-Fulfillment view with separate order and payment status lifecycles",
    caption: "Decoupled fulfillment and payment state machines prevent premature dispatch or false settlement.",
    hotspots: ["Independent Order vs Payment Status", "Reservation Lock Tracking"]
  },
  {
    id: "purchases",
    label: "Purchases & R3 Gate",
    route: "/purchases",
    status: "DEMO",
    src: "/screenshots/04-purchases-r3.png",
    alt: "VyapaarSaathi Purchase Drafts with R3 role gating and payload hash verification",
    caption: "AI-prepared replenishment drafts require authorized role sign-off bound to a canonical payload hash.",
    hotspots: ["R3 Risk Tier Badge", "Role-Restricted Approval", "Demo Payload Hash"]
  },
  {
    id: "finance",
    label: "Finance",
    route: "/finance",
    status: "PARTIAL",
    src: "/screenshots/05-finance.png",
    alt: "VyapaarSaathi Finance and Expense Ledger in INR",
    caption: "Cash flow, expense ledger, and P&L overview in INR. Canonical Frappe/ERPNext GL sync is planned.",
    hotspots: ["INR Revenue & Expense Summary", "Expense Entry & Simulated OCR"]
  },
  {
    id: "ai",
    label: "Saathi Co-pilot",
    route: "/ai",
    status: "DEMO",
    src: "/screenshots/06-ai-center.png",
    alt: "VyapaarSaathi Saathi Co-pilot showing 6 specialist agents and Demo-Scripted responses",
    caption: "Six specialist agents (ARJUN, MAYA, NETRA, CHANAKYA, PHANTOM, DHRUV) cite workspace records and propose drafts.",
    hotspots: ["6 Governed Agents", "Source Record Citations", "Demo-Scripted Disclosure"]
  },
  {
    id: "preferences",
    label: "Governance & Reset",
    route: "/preferences",
    status: "IMPLEMENTED",
    src: "/screenshots/07-preferences.png",
    alt: "VyapaarSaathi Preferences, Accessibility, and Demo Reset controls",
    caption: "Theme, accessibility, reduced-motion controls, and isolated demo state reset.",
    hotspots: ["Demo Storage Isolation", "Reduced Motion Support"]
  }
];

export const PLATFORM_FEATURES = [
  {
    name: "Business Dashboard",
    status: "DEMO",
    what: "Unifies sales, overdue receivables, low-stock alerts, and pending approvals in one view.",
    why: "Eliminates daily tab-switching across accounting, chat, and spreadsheet tools.",
    how: "Computes drill-down KPIs deterministically from the active workspace state."
  },
  {
    name: "Sales & Billing",
    status: "PARTIAL",
    what: "Supports POS cart checkout, barcode lookup, and GST-inclusive INR calculations.",
    why: "Speeds up counter billing while keeping stock counts aligned.",
    how: "Deducts available stock and generates an order record in the demo workspace."
  },
  {
    name: "Inventory",
    status: "DEMO",
    what: "Tracks On-Hand, Reserved, Available, In-Transit, and Damaged stock by location.",
    why: "Prevents overselling across physical counters and digital channels.",
    how: "Separates physical stock from active order reservations per store or warehouse."
  },
  {
    name: "Procurement",
    status: "DEMO",
    what: "Generates reorder drafts with supplier, unit cost, GST, and reorder reason.",
    why: "Prevents silent restock errors and unauthorized purchasing.",
    how: "Enforces R3 role checks and canonical payload-hash validation before approval."
  },
  {
    name: "Orders & Fulfillment",
    status: "DEMO",
    what: "Manages order intake, packing verification, and delivery progress.",
    why: "Keeps fulfillment progress independent from payment settlement status.",
    how: "Maintains separate Order Status and Payment Status state machines."
  },
  {
    name: "Finance",
    status: "PARTIAL",
    what: "Tracks revenue, operating expenses, and net P&L visibility in INR.",
    why: "Gives owners immediate cash-flow context alongside daily operations.",
    how: "Front-end ledger today; Frappe/ERPNext is the planned canonical GL authority."
  },
  {
    name: "Analytics",
    status: "PARTIAL",
    what: "Breaks down gross sales, average order value, and category stock capital.",
    why: "Highlights where working capital is concentrated or slowing down.",
    how: "Aggregates product valuation and order totals from workspace records."
  },
  {
    name: "Workforce & Locations",
    status: "PARTIAL",
    what: "Provides views for stores, registers, suppliers, and role assignments.",
    why: "Clarifies operational accountability across multi-branch teams.",
    how: "Client-side role switcher in Demo Mode; server-side RBAC/ABAC is planned."
  },
  {
    name: "AI Assistant (Saathi)",
    status: "DEMO",
    what: "Routes operational questions across 6 specialist agents and prepares action drafts.",
    why: "Reduces manual lookup while keeping humans in full command.",
    how: "Scripted Demo Router today citing workspace records; live LLM tools are planned."
  },
  {
    name: "Integrations",
    status: "PLANNED",
    what: "Defines clean boundaries for ERPNext, Medusa v2, Puck, WhatsApp, and marketplaces.",
    why: "Avoids dual-ledger drift by assigning one system of record per domain.",
    how: "Specified via transactional outbox and idempotency contracts in architecture docs."
  }
];

export const INDUSTRY_PACKS = [
  {
    slug: "retail",
    name: "Retail & Omnichannel",
    workflow: "Product-to-Order",
    status: "DEMO",
    summary: "Multi-location stock reservations, POS & channel orders, and R3 purchase replenishment.",
    path: "/solutions/retail"
  },
  {
    slug: "engineering",
    name: "Engineering / EPC",
    workflow: "Tender-to-Cash",
    status: "PLANNED",
    summary: "Planned first backend pilot wedge: tender intake, corrigenda diffs, BOQ, site DPR/MB, and RA billing.",
    path: "/solutions/engineering"
  },
  {
    slug: "food",
    name: "Food & QSR",
    workflow: "Recipe-to-Order",
    status: "PLANNED",
    summary: "Planned pack for recipe BOM, batch expiry, kitchen routing, and aggregator reconciliation.",
    path: "/solutions/food"
  },
  {
    slug: "distribution",
    name: "Trading & Distribution",
    workflow: "Purchase-to-Sales",
    status: "PLANNED",
    summary: "Planned pack for wholesale price lists, credit limits, beat dispatch, and GRN matching.",
    path: "/solutions/distribution"
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    workflow: "Plan-to-Produce",
    status: "PLANNED",
    summary: "Planned pack on ERPNext manufacturing backbone for multi-level BOM, MRP, and QC.",
    path: "/solutions/manufacturing"
  },
  {
    slug: "services",
    name: "Services & Agencies",
    workflow: "Scope-to-Retainer",
    status: "PLANNED",
    summary: "Planned pack for milestone timesheets, retainers, expense recovery, and recurring billing.",
    path: "/solutions/services"
  }
];
