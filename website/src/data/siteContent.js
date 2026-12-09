import { SCREENSHOT_ASSETS } from "../assets/screenshotsBundle.js";
import {
  heroFounder,
  founderFashion,
  founderFood,
  founderDistribution,
  founderManufacturing,
  founderServices,
  founderEpc,
  founderFinance
} from "../assets/charactersBundle.js";

export const PUBLIC_CONTACT_EMAIL = "";
export const APP_URL = "https://vyapaar-saathi-os.vercel.app/";

export const NAV_LINKS = [
  { label: "Platform", path: "/platform" },
  { label: "Industries", path: "/industries" },
  { label: "AI & Governance", path: "/ai-governance" },
  { label: "Product Tour", path: "/product-tour" },
  { label: "Early Access", path: "/pricing" }
];

export const FOOTER_COLUMNS = [
  {
    title: "Platform",
    links: [
      { label: "Operating Foundation", path: "/platform" },
      { label: "Interactive Tour", path: "/product-tour" },
      { label: "AI & R0–R4 Governance", path: "/ai-governance" },
      { label: "Roadmap & Status", path: "/architecture-roadmap" }
    ]
  },
  {
    title: "Solutions",
    links: [
      { label: "Industry Packs", path: "/industries" },
      { label: "Early Access & Pilot", path: "/pricing" },
      { label: "About VyapaarSaathi", path: "/about" }
    ]
  },
  {
    title: "Connect",
    links: [
      { label: "Book a Walkthrough", path: "/book-a-demo" },
      { label: "Contact", path: "/contact" },
      { label: "Privacy Policy", path: "/privacy" },
      { label: "Terms of Use", path: "/terms" }
    ]
  }
];

export const SCREENSHOT_PREVIEWS = [
  {
    id: "dashboard",
    label: "Command Centre",
    title: "Owner Command Centre",
    status: "DEMO",
    src: "/screenshots/01-dashboard.png",
    bundledSrc: SCREENSHOT_ASSETS.dashboard,
    caption: "Unified daily pulse showing today's sales, pending orders, low-stock SKUs, R3 approvals, and AI Action Center.",
    workspaceNote: "Interactive Demo Preview — Synthetic Data (Northstar Streetwear)"
  },
  {
    id: "inventory",
    label: "Inventory",
    title: "Inventory by Location",
    status: "IMPLEMENTED",
    src: "/screenshots/02-inventory.png",
    bundledSrc: SCREENSHOT_ASSETS.inventory,
    caption: "Multi-location stock tracking across flagship stores and warehouses with reorder thresholds and SKU lookup.",
    workspaceNote: "Interactive Demo Preview — Synthetic Data"
  },
  {
    id: "orders",
    label: "Orders",
    title: "Order-to-Fulfillment",
    status: "IMPLEMENTED",
    src: "/screenshots/03-orders.png",
    bundledSrc: SCREENSHOT_ASSETS.orders,
    caption: "End-to-end order lifecycle from confirmation and packing verification to dispatch and returns.",
    workspaceNote: "Interactive Demo Preview — Synthetic Data"
  },
  {
    id: "purchases",
    label: "Purchases & R3",
    title: "Purchases & R3 Drafts",
    status: "IMPLEMENTED",
    src: "/screenshots/04-purchases-r3.png",
    bundledSrc: SCREENSHOT_ASSETS.purchases,
    caption: "Supplier purchase orders gated by R3 human approval before inventory commitment or vendor dispatch.",
    workspaceNote: "Interactive Demo Preview — Synthetic Data"
  },
  {
    id: "finance",
    label: "Finance",
    title: "Finance & Receivables",
    status: "DEMO",
    src: "/screenshots/05-finance.png",
    bundledSrc: SCREENSHOT_ASSETS.finance,
    caption: "Receivables tracking, GST-ready invoice totals in INR, and overdue payment visibility.",
    workspaceNote: "Interactive Demo Preview — Synthetic Data"
  },
  {
    id: "ai-center",
    label: "Saathi AI",
    title: "Saathi AI Command Center",
    status: "DEMO",
    src: "/screenshots/06-ai-center.png",
    bundledSrc: SCREENSHOT_ASSETS["ai-center"],
    caption: "Six domain-aware AI assistants proposing structured drafts and operational recommendations under R0–R4 rules.",
    workspaceNote: "Interactive Demo Preview — Synthetic Data"
  },
  {
    id: "preferences",
    label: "Preferences",
    title: "Workspace & Role Controls",
    status: "IMPLEMENTED",
    src: "/screenshots/07-preferences.png",
    bundledSrc: SCREENSHOT_ASSETS.preferences,
    caption: "Role switching, industry pack configuration, bilingual labels, and workspace safety controls.",
    workspaceNote: "Interactive Demo Preview — Synthetic Data"
  }
];

export const CHARACTER_CAST = [
  {
    id: "d2c-founder",
    name: "Aarav Mehta",
    role: "D2C & Retail Founder",
    industry: "Retail & Omnichannel",
    image: heroFounder,
    alt: "3D stylized portrait of an Indian D2C retail founder holding a smartphone",
    headline: "Runs store POS, online orders, and warehouse stock from one screen.",
    workflow: "Checks morning command centre on mobile, approves R3 restock drafts, and tracks same-day dispatch.",
    badge: "Command Centre"
  },
  {
    id: "fashion-founder",
    name: "Ananya Kapoor",
    role: "Fashion & Boutique Founder",
    industry: "Fashion & Lifestyle",
    image: founderFashion,
    alt: "3D stylized portrait of an Indian fashion boutique founder reviewing a product tag with a tablet",
    headline: "Turns physical garment samples into verified SKUs in seconds.",
    workflow: "Captures hang-tag and size matrix, verifies catalog identity, and syncs boutique + online stock.",
    badge: "Catalog & Variants"
  },
  {
    id: "food-founder",
    name: "Kabir Nair",
    role: "Cafe & Cloud Kitchen Founder",
    industry: "Food & QSR",
    image: founderFood,
    alt: "3D stylized portrait of an Indian cafe and cloud kitchen founder checking an order tablet",
    headline: "Keeps kitchen prep, counter billing, and ingredient stock in lockstep.",
    workflow: "Monitors high-velocity orders, tracks perishable thresholds, and closes daily shift ledgers cleanly.",
    badge: "High-Velocity POS"
  },
  {
    id: "distribution-founder",
    name: "Vikram Sethi",
    role: "Wholesale & Distribution Lead",
    industry: "Wholesale & Distribution",
    image: founderDistribution,
    alt: "3D stylized portrait of an Indian wholesale entrepreneur scanning a parcel barcode",
    headline: "Eliminates dispatch mismatches across godowns and B2B buyers.",
    workflow: "Scans parcel barcodes during packing verification, tracks credit receivables, and automates reorder alerts.",
    badge: "Barcode & Dispatch"
  },
  {
    id: "manufacturing-founder",
    name: "Rohan Deshmukh",
    role: "Manufacturing Founder",
    industry: "Manufacturing",
    image: founderManufacturing,
    alt: "3D stylized portrait of an Indian manufacturing founder reviewing production data on a tablet",
    headline: "Connects raw material procurement, batch stock, and finished-goods dispatch.",
    workflow: "Monitors component reorder thresholds, approves vendor PO drafts at R3, and tracks batch readiness.",
    badge: "BOM & Procurement"
  },
  {
    id: "services-director",
    name: "Nandini Verma",
    role: "Service-Business & Ops Director",
    industry: "Services & Agencies",
    image: founderServices,
    alt: "3D stylized portrait of an Indian service-business operations director in a deep forest blazer",
    headline: "Unifies client billing, delivery milestones, and team approvals on one ledger.",
    workflow: "Reviews daily receivables in INR, coordinates multi-role handoffs, and audits service delivery SLAs.",
    badge: "Milestones & Billing"
  },
  {
    id: "epc-lead",
    name: "Siddharth Rao",
    role: "Engineering & EPC Project Lead",
    industry: "Engineering / EPC",
    image: founderEpc,
    alt: "3D stylized portrait of an Indian EPC project manager holding a hard hat and rugged tablet",
    headline: "Brings site procurement, material transfers, and approvals under control.",
    workflow: "Requests site materials, routes high-value POs through R3 sign-off, and audits vendor deliveries.",
    badge: "Site Transfers & POs"
  },
  {
    id: "finance-director",
    name: "Meera Iyer",
    role: "Finance & Operations Director",
    industry: "Finance & Governance",
    image: founderFinance,
    alt: "3D stylized portrait of an Indian female finance and operations director with a laptop",
    headline: "Enforces approval gates and clean INR ledgers without slowing teams.",
    workflow: "Reviews pending R3 financial drafts, reconciles expected vs. overdue payments, and audits role activity.",
    badge: "R3 Approvals & Ledger"
  }
];

export const CAPABILITIES_BENTO = [
  {
    id: "command-centre",
    title: "Owner Command Centre",
    summary: "Real-time daily pulse across sales, pending orders, low-stock SKUs, and approval queues.",
    status: "DEMO",
    span: "wide",
    metric: "1 unified workspace"
  },
  {
    id: "inventory",
    title: "Multi-Location Inventory",
    summary: "Track quantities across flagship stores, godowns, and transit with reorder alerts.",
    status: "IMPLEMENTED",
    span: "normal",
    metric: "SKU + Bin level"
  },
  {
    id: "pos-billing",
    title: "POS Billing & GST Invoices",
    summary: "Fast counter checkout with INR formatting, customer attach, and instant stock deduction.",
    status: "IMPLEMENTED",
    span: "normal",
    metric: "Instant sync"
  },
  {
    id: "orders",
    title: "Order-to-Fulfillment",
    summary: "Structured states from confirmation and packing verification to dispatch and returns.",
    status: "IMPLEMENTED",
    span: "normal",
    metric: "Zero lost tickets"
  },
  {
    id: "purchases-r3",
    title: "Purchases & R3 Approvals",
    summary: "Draft supplier POs automatically, then require explicit human sign-off before commitment.",
    status: "IMPLEMENTED",
    span: "wide",
    metric: "Human-in-the-loop"
  },
  {
    id: "finance",
    title: "Finance & Receivables",
    summary: "Monitor expected collections, overdue invoices, and cash-flow impact in real time.",
    status: "DEMO",
    span: "normal",
    metric: "INR Ledger"
  },
  {
    id: "catalog",
    title: "Digital Product Identity",
    summary: "Verify product completeness, attributes, HSN/tax readiness, and barcode mapping.",
    status: "IMPLEMENTED",
    span: "normal",
    metric: "Verified SKUs"
  },
  {
    id: "transfers",
    title: "Stock Transfers",
    summary: "Move inventory between branches with full dispatch and receipt audit trails.",
    status: "IMPLEMENTED",
    span: "normal",
    metric: "Branch-to-branch"
  },
  {
    id: "whatsapp",
    title: "Customer 360 & WhatsApp",
    summary: "Unified buyer history, repeat order context, and conversational commerce previews.",
    status: "DEMO",
    span: "normal",
    metric: "CRM + Messaging"
  },
  {
    id: "saathi-ai",
    title: "Saathi AI Action Center",
    summary: "Six domain specialists surface prioritized actions without silent autonomous execution.",
    status: "DEMO",
    span: "wide",
    metric: "6 Domain Agents"
  }
];

export const PRODUCT_STORY_STEPS = [
  {
    step: "01",
    title: "Physical Product",
    short: "Physical",
    status: "IMPLEMENTED",
    detail: "A new garment, box, or spare part arrives at your store or warehouse.",
    output: "Raw item ready for intake"
  },
  {
    step: "02",
    title: "Camera Capture",
    short: "Capture",
    status: "DEMO",
    detail: "Staff snaps the product or hang-tag from mobile or desktop intake.",
    output: "Visual + tag frame captured"
  },
  {
    step: "03",
    title: "AI Product Understanding",
    short: "AI Parse",
    status: "DEMO",
    detail: "NETRA extracts category, attributes, variants, and flags missing verification.",
    output: "Structured attribute draft"
  },
  {
    step: "04",
    title: "Digital Product Identity",
    short: "Identity",
    status: "IMPLEMENTED",
    detail: "Product record is verified with pricing, tax class, and completeness score.",
    output: "Verified catalog master"
  },
  {
    step: "05",
    title: "SKU / Barcode",
    short: "SKU",
    status: "IMPLEMENTED",
    detail: "Unique SKU and scannable barcode bind physical stock to the digital record.",
    output: "NS-TRK-09 assigned"
  },
  {
    step: "06",
    title: "Inventory",
    short: "Inventory",
    status: "IMPLEMENTED",
    detail: "Stock levels update across store and warehouse locations with reorder rules.",
    output: "Live multi-location count"
  },
  {
    step: "07",
    title: "Orders",
    short: "Orders",
    status: "IMPLEMENTED",
    detail: "POS bills and online orders reserve stock cleanly without overselling.",
    output: "Confirmed order queue"
  },
  {
    step: "08",
    title: "Fulfilment",
    short: "Fulfilment",
    status: "IMPLEMENTED",
    detail: "Packing verification and dispatch close the loop with customer tracking.",
    output: "Verified dispatch & receipt"
  },
  {
    step: "09",
    title: "Business Intelligence",
    short: "Intel",
    status: "DEMO",
    detail: "CHANAKYA & Command Centre surface margin, velocity, and restock priorities.",
    output: "Actionable daily pulse"
  }
];

export const SAATHI_AGENTS = [
  {
    code: "ARJUN",
    domain: "Operations & Dispatch",
    status: "DEMO",
    focus: "Flags stuck orders, packing bottlenecks, and same-day dispatch priorities.",
    guardrail: "Proposes dispatch batches; never ships without operator confirmation."
  },
  {
    code: "MAYA",
    domain: "Inventory & Reorder",
    status: "DEMO",
    focus: "Detects SKUs approaching reorder thresholds and drafts supplier PO quantities.",
    guardrail: "Routes every restock draft through R3 purchase approval."
  },
  {
    code: "NETRA",
    domain: "Catalog & Product Identity",
    status: "DEMO",
    focus: "Identifies incomplete SKU metadata, missing barcodes, and verification gaps.",
    guardrail: "Highlights catalog fixes for human review before publishing."
  },
  {
    code: "CHANAKYA",
    domain: "Finance & Margin Intel",
    status: "DEMO",
    focus: "Tracks expected vs. overdue receivables, cash-flow exposure, and unit margins.",
    guardrail: "Read-only financial analysis; never alters ledger entries autonomously."
  },
  {
    code: "PHANTOM",
    domain: "Risk & Anomaly Guard",
    status: "DEMO",
    focus: "Spots unusual stock adjustments, high-value discounts, and return spikes.",
    guardrail: "Escalates anomalies to Store Owner and Finance Director."
  },
  {
    code: "DHRUV",
    domain: "Approvals & Audit Trail",
    status: "IMPLEMENTED",
    focus: "Coordinates R0–R4 permission checks and preserves traceable decision context.",
    guardrail: "Enforces role-based boundaries across every consequential workflow."
  }
];

export const GOVERNANCE_TIERS = [
  {
    tier: "R0",
    label: "Read-Only Visibility",
    rule: "Safe queries, KPI summaries, and stock lookups with zero state mutation.",
    example: "Viewing Command Centre metrics or checking branch stock."
  },
  {
    tier: "R1",
    label: "Low-Risk Drafts",
    rule: "Reversible local drafts and catalog notes created for operator review.",
    example: "Drafting a product description or customer follow-up note."
  },
  {
    tier: "R2",
    label: "Operational Execution",
    rule: "Standard day-to-day workflows executed by authorized staff roles.",
    example: "Completing a POS bill, packing verification, or stock transfer receipt."
  },
  {
    tier: "R3",
    label: "High-Impact Approval Gate",
    rule: "Consequential financial or inventory commitments paused for explicit sign-off.",
    example: "Approving supplier Purchase Orders or bulk inventory write-offs."
  },
  {
    tier: "R4",
    label: "Restricted Admin Control",
    rule: "System-wide configuration, role policy changes, and sensitive overrides.",
    example: "Modifying approval thresholds or resetting workspace state."
  }
];

export const PLATFORM_FEATURES = [
  {
    id: "command-centre",
    title: "Owner Command Centre",
    status: "DEMO",
    summary: "Real-time operational summary across sales, pending orders, low-stock SKUs, and R3 approvals."
  },
  {
    id: "inventory",
    title: "Multi-Location Inventory",
    status: "IMPLEMENTED",
    summary: "Track stock across flagship retail stores and warehouses with threshold alerts and transfers."
  },
  {
    id: "orders",
    title: "Order-to-Fulfillment",
    status: "IMPLEMENTED",
    summary: "Manage order confirmation, packing verification, dispatch, and customer returns in one flow."
  },
  {
    id: "purchases-r3",
    title: "Purchases & R3 Approval Gate",
    status: "IMPLEMENTED",
    summary: "Draft supplier purchase orders and enforce explicit human sign-off before commitment."
  },
  {
    id: "pos-billing",
    title: "POS Billing",
    status: "IMPLEMENTED",
    summary: "Fast counter checkout with INR currency formatting, GST breakdown, and instant stock sync."
  },
  {
    id: "saathi-ai",
    title: "Saathi AI Specialists",
    status: "DEMO",
    summary: "Six domain-focused assistants (ARJUN, MAYA, NETRA, CHANAKYA, PHANTOM, DHRUV) under R0–R4 rules."
  }
];

export const INDUSTRY_PACKS = [
  {
    id: "retail-d2c",
    name: "Retail & Omnichannel D2C",
    status: "IMPLEMENTED",
    summary: "POS counter billing, multi-store inventory, packing verification, and customer returns."
  },
  {
    id: "fashion-lifestyle",
    name: "Fashion & Lifestyle",
    status: "IMPLEMENTED",
    summary: "Size/color SKU matrices, hang-tag verification, and seasonal restock planning."
  },
  {
    id: "wholesale-distribution",
    name: "Wholesale & Distribution",
    status: "PARTIAL",
    summary: "Warehouse-to-branch transfers, barcode parcel verification, and B2B receivables tracking."
  },
  {
    id: "food-qsr",
    name: "Food & QSR",
    status: "PLANNED",
    summary: "High-velocity counter orders, kitchen prep queues, and perishable batch thresholds."
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    status: "PLANNED",
    summary: "Bill of materials, raw-to-finished conversion, and batch quality checkpoints."
  },
  {
    id: "services-agencies",
    name: "Services & Agencies",
    status: "PLANNED",
    summary: "Project milestones, retainer invoicing, and team capacity utilization."
  },
  {
    id: "engineering-epc",
    name: "Engineering / EPC",
    status: "PLANNED",
    summary: "Site material requisitions, vendor PO approvals, and project cost governance."
  }
];
