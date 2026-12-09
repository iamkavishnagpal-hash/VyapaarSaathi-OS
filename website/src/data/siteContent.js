export const PUBLIC_CONTACT_EMAIL = "";
export const PUBLIC_LIVE_URL = "https://vyapaarsaath-os-pwa.vercel.app/";
export const APP_URL = "https://vyapaarsaath-os-pwa.vercel.app/";
export const LIVE_DEMO_URL = "https://retail-os-puce.vercel.app/dashboard";

export const NAV_LINKS = [
  { label: "Product", path: "/#product" },
  { label: "Solutions", path: "/solutions" },
  { label: "Industries", path: "/#industries" },
  { label: "Resources", path: "/resources" },
  { label: "Company", path: "/company" }
];

export const HEADER_NAV = [
  {
    id: "product",
    label: "Product",
    href: "/#product",
    items: [
      { label: "Module Explorer", description: "Interactive 8-tab Northstar workspace", href: "/#product" },
      { label: "Product Film", description: "12-second workflow concept reel", href: "/#product-film" },
      { label: "Guided Tour", description: "4-scene interactive walkthrough", href: "/#tour" },
      { label: "Saathi AI", description: "6 specialists with R0–R4 gates", href: "/#saathi" }
    ]
  },
  {
    id: "solutions",
    label: "Solutions",
    href: "/solutions",
    items: [
      { label: "How It Works", description: "10-stage connected business flow", href: "/#how" },
      { label: "Trust & Control", description: "R0–R4 human approval model", href: "/#trust" },
      { label: "Platform Architecture", description: "4-layer shared operational core", href: "/platform" },
      { label: "Book a Walkthrough", description: "Prepare a demo request", href: "/book-a-demo" }
    ]
  },
  {
    id: "industries",
    label: "Industries",
    href: "/#industries",
    items: [
      { label: "All 7 Industry Packs", description: "Retail, Fashion, QSR, Distribution, Mfg, Services, EPC", href: "/#industries" },
      { label: "Retail & D2C", description: "Active retail demo", href: "/solutions/retail" },
      { label: "Trading & Distribution", description: "Partial multi-warehouse pack", href: "/solutions/distribution" },
      { label: "Engineering & EPC", description: "Planned pilot scope", href: "/solutions/engineering" }
    ]
  },
  {
    id: "resources",
    label: "Resources",
    href: "/resources",
    items: [
      { label: "Product Capabilities", description: "Module status overview", href: "/features" },
      { label: "Developer Ecosystem", description: "Connectors & API boundaries", href: "/developers" },
      { label: "Documentation & Guides", description: "Architecture and brief notes", href: "/resources" }
    ]
  },
  {
    id: "company",
    label: "Company",
    href: "/company",
    items: [
      { label: "India First, Global Ready", description: "Company vision and roadmap", href: "/company" },
      { label: "Pricing & Rollout", description: "Pilot scoping model", href: "/pricing" },
      { label: "Early Access", description: "Request pilot onboarding", href: "/early-access" },
      { label: "Contact", description: "Prepare an enquiry summary", href: "/contact" }
    ]
  }
];

export const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Module Explorer", path: "/#product" },
      { label: "Guided Tour", path: "/#tour" },
      { label: "Saathi AI", path: "/#saathi" },
      { label: "Platform Architecture", path: "/platform" }
    ]
  },
  {
    title: "Solutions",
    links: [
      { label: "Industry Packs", path: "/#industries" },
      { label: "Trust & R0–R4 Control", path: "/#trust" },
      { label: "Pricing & Pilot", path: "/pricing" },
      { label: "Company & Vision", path: "/company" }
    ]
  },
  {
    title: "Connect",
    links: [
      { label: "Book a Walkthrough", path: "/book-a-demo" },
      { label: "Early Access", path: "/early-access" },
      { label: "Contact", path: "/contact" },
      { label: "Privacy Policy", path: "/privacy" },
      { label: "Terms of Use", path: "/terms" }
    ]
  }
];

export const BUSINESS_STRIP_TYPES = [
  { icon: "▤", label: "Retail & Kirana" },
  { icon: "✂", label: "Boutique & Fashion" },
  { icon: "▣", label: "Wholesale & Distribution" },
  { icon: "♨", label: "Cafe & QSR" },
  { icon: "⚙", label: "Manufacturing" },
  { icon: "⌂", label: "Services & Projects" }
];

export const CONNECTED_OS_NODES = [
  { id: "saathi", positionClass: "node-top", icon: "✳", title: "Saathi AI", subtitle: "Your business copilot" },
  { id: "sales", positionClass: "node-left", icon: "▣", title: "Sales & Orders", subtitle: "POS · Web · WhatsApp" },
  { id: "inventory", positionClass: "node-right", icon: "▦", title: "Inventory", subtitle: "Stock · Barcode · Transfer" },
  { id: "commerce", positionClass: "node-top-left", icon: "▤", title: "Commerce", subtitle: "Online + Offline" },
  { id: "purchases", positionClass: "node-top-right", icon: "↗", title: "Purchases", subtitle: "Suppliers · Reorder" },
  { id: "finance", positionClass: "node-bottom-left", icon: "₹", title: "Finance", subtitle: "Cash · Expenses · Dues" },
  { id: "team", positionClass: "node-bottom-right", icon: "♟", title: "Team & Approvals", subtitle: "Roles · Decisions" }
];

export const NORTHSTAR_PRODUCTS = [
  {
    name: "Northstar Heavyweight Oversized Hoodie",
    sku: "NS-HD-001",
    category: "Apparel",
    price: 2999,
    cost: 1250,
    on: 8,
    res: 2,
    available: 6,
    threshold: 12,
    health: "96%"
  },
  {
    name: "Northstar Ripstop Utility Cargo",
    sku: "NS-CG-002",
    category: "Apparel",
    price: 2499,
    cost: 1100,
    on: 26,
    res: 3,
    available: 23,
    threshold: 10,
    health: "95%"
  },
  {
    name: "Northstar Boxy Drop-Shoulder Tee",
    sku: "NS-TS-003",
    category: "Apparel",
    price: 1299,
    cost: 480,
    on: 54,
    res: 4,
    available: 50,
    threshold: 15,
    health: "99%"
  },
  {
    name: "Northstar Court Low Sneakers",
    sku: "NS-SN-201",
    category: "Footwear",
    price: 4499,
    cost: 2100,
    on: 6,
    res: 2,
    available: 4,
    threshold: 8,
    health: "94%"
  },
  {
    name: "Northstar Trail Runner Knit",
    sku: "NS-RN-202",
    category: "Footwear",
    price: 3899,
    cost: 1850,
    on: 22,
    res: 1,
    available: 21,
    threshold: 8,
    health: "86%"
  }
];

export const NORTHSTAR_ORDERS = [
  {
    id: "NS-2026-1042",
    customer: "Aarav Mehta",
    channel: "Web Storefront · Delhi",
    total: "₹8,497",
    totalValue: 8497,
    fulfil: "Packing",
    payment: "Authorized"
  },
  {
    id: "NS-2026-1043",
    customer: "Ananya Iyer",
    channel: "WhatsApp Order · Bengaluru",
    total: "₹8,998",
    totalValue: 8998,
    fulfil: "Confirmed",
    payment: "Overdue"
  },
  {
    id: "NS-2026-1041",
    customer: "Rohan Verma",
    channel: "Walk-in POS · Bengaluru",
    total: "₹4,499",
    totalValue: 4499,
    fulfil: "Delivered",
    payment: "Paid"
  }
];

export const NORTHSTAR_CHANNELS = [
  { name: "Northstar POS", detail: "Retail checkout", statusLabel: "Demo flow", tone: "good" },
  { name: "Northstar Web Store", detail: "Commerce storefront", statusLabel: "Simulated", tone: "neutral" },
  { name: "WhatsApp Commerce", detail: "Order intake", statusLabel: "Connector required", tone: "warn" },
  { name: "Shopify Store", detail: "External commerce", statusLabel: "Not connected", tone: "warn" },
  { name: "Amazon Marketplace", detail: "Marketplace listing", statusLabel: "Not connected", tone: "warn" },
  { name: "Flipkart Marketplace", detail: "Marketplace listing", statusLabel: "Not connected", tone: "warn" }
];

export const NORTHSTAR_PURCHASE_DRAFT = {
  sku: "NS-HD-001",
  productName: "Northstar Heavyweight Oversized Hoodie",
  available: 6,
  threshold: 12,
  suggestedQty: 30,
  draftTotal: "₹42,000",
  supplier: "Tiruppur Knitwear",
  approvalGate: "R3 required"
};

export const TOUR_CHAPTERS = [
  {
    step: 0,
    code: "01",
    k: "01 / SELL",
    chapterTitle: "Scan product & create bill",
    chapterMeta: "POS / 08 sec",
    title: "Scan a product. Create a bill.",
    body: "Choose an item or scan its barcode. Product, price and tax information comes from the catalog record.",
    stats: [
      { label: "ITEM", value: "NS-HD-001" },
      { label: "PRICE", value: "₹2,999" },
      { label: "ACTION", value: "BILL CREATED" }
    ],
    icon: "▣"
  },
  {
    step: 1,
    code: "02",
    k: "02 / STOCK",
    chapterTitle: "Stock updates across records",
    chapterMeta: "Inventory / live view",
    title: "Stock position becomes clear.",
    body: "A sale changes the stock record. On-hand, reserved, available and in-transit quantities remain separate.",
    stats: [
      { label: "ON-HAND", value: "8" },
      { label: "RESERVED", value: "2" },
      { label: "AVAILABLE", value: "6" }
    ],
    icon: "▦"
  },
  {
    step: 2,
    code: "03",
    k: "03 / ORDER",
    chapterTitle: "Customer order moves forward",
    chapterMeta: "Orders / fulfilment",
    title: "Order moves to fulfilment.",
    body: "Channel, location, reservation, fulfilment status and payment status travel together — but remain distinct.",
    stats: [
      { label: "ORDER", value: "NS-2026-1042" },
      { label: "FULFILMENT", value: "Packing" },
      { label: "PAYMENT", value: "Authorized" }
    ],
    icon: "≡"
  },
  {
    step: 3,
    code: "04",
    k: "04 / APPROVAL",
    chapterTitle: "Low stock becomes a purchase draft",
    chapterMeta: "R3 / approval",
    title: "Low stock becomes a draft — not an unchecked order.",
    body: "The system prepares a purchase suggestion with source evidence. An authorized person makes the decision.",
    stats: [
      { label: "DRAFT QTY", value: "30 units" },
      { label: "DRAFT TOTAL", value: "₹42,000" },
      { label: "GATE", value: "R3 approval" }
    ],
    icon: "✓"
  }
];

export const WORKFLOW_STAGES_10 = [
  {
    step: "01",
    title: "Physical Product",
    short: "Physical",
    status: "IMPLEMENTED",
    detail: "A garment, retail box, or industrial component arrives at your store counter or godown.",
    output: "Item ready for intake"
  },
  {
    step: "02",
    title: "Product Capture",
    short: "Capture",
    status: "DEMO",
    detail: "Staff captures the item or hang-tag via mobile camera or desktop upload.",
    output: "Visual + tag frame captured"
  },
  {
    step: "03",
    title: "Digital Product Identity",
    short: "Identity",
    status: "IMPLEMENTED",
    detail: "Category, attributes, HSN/GST class, cost, and selling price form a verified product master.",
    output: "Verified catalog master"
  },
  {
    step: "04",
    title: "SKU / Barcode",
    short: "SKU",
    status: "IMPLEMENTED",
    detail: "A unique SKU and scannable Code 128 barcode bind physical units to digital records.",
    output: "NS-HD-001 assigned"
  },
  {
    step: "05",
    title: "Inventory",
    short: "Inventory",
    status: "IMPLEMENTED",
    detail: "On-hand, reserved, available, and in-transit balances stay separated across locations.",
    output: "6 available · Threshold 12"
  },
  {
    step: "06",
    title: "POS / Billing",
    short: "POS",
    status: "IMPLEMENTED",
    detail: "Counter billing pulls catalog pricing and 18% GST calculation with instant stock deduction.",
    output: "Counter bill prepared"
  },
  {
    step: "07",
    title: "Orders",
    short: "Orders",
    status: "IMPLEMENTED",
    detail: "Storefront, WhatsApp, and walk-in orders reserve inventory cleanly without overselling.",
    output: "Order NS-2026-1042 queued"
  },
  {
    step: "08",
    title: "Fulfilment",
    short: "Fulfilment",
    status: "IMPLEMENTED",
    detail: "Packing verification and dispatch track delivery separately from payment settlement.",
    output: "Packing -> Delivered"
  },
  {
    step: "09",
    title: "Purchase / Replenishment",
    short: "Purchases",
    status: "IMPLEMENTED",
    detail: "Low-stock items trigger a supplier PO draft gated by R3 human approval before dispatch.",
    output: "30 units draft · R3 gate"
  },
  {
    step: "10",
    title: "Business Insights",
    short: "Insights",
    status: "DEMO",
    detail: "Owner Command Centre and Saathi AI surface margin, turnover, dues, and next decisions.",
    output: "Daily pulse & evidence"
  }
];

export const PRODUCT_STORY_STEPS = WORKFLOW_STAGES_10;

export const SAATHI_AGENTS = [
  {
    code: "ARJUN",
    name: "ARJUN",
    domain: "Sales & Orders",
    status: "DEMO",
    focus: "Tracks counter POS velocity, pending web/WhatsApp orders, and packing bottlenecks.",
    guardrail: "Proposes dispatch batches; never ships or cancels orders without operator confirmation.",
    samplePrompt: "Kaunse orders aaj dispatch ke liye ready hain?",
    sampleResponse: "Order NS-2026-1042 (₹8,497) packing mein hai aur payment authorized hai. NS-2026-1043 (₹8,998) confirmation par hai.",
    evidence: [
      { label: "ORDER / NS-2026-1042", value: "Packing · Authorized" },
      { label: "ORDER / NS-2026-1043", value: "Confirmed · Overdue" }
    ],
    gate: "R2 operational check · Dispatch requires staff verification."
  },
  {
    code: "Mahira",
    name: "Mahira",
    domain: "Inventory & Stock",
    status: "DEMO",
    focus: "Monitors on-hand vs. reserved balances, reorder thresholds, and store-to-warehouse gaps.",
    guardrail: "Flags low-stock SKUs with exact counts; routes replenishment into R3 approval.",
    samplePrompt: "Kaunse products ka stock kam hai?",
    sampleResponse: "Northstar demo workspace mein 2 products reorder threshold se neeche hain. Purchase draft ready ho sakta hai — approval aap denge.",
    evidence: [
      { label: "HOODIE / NS-HD-001", value: "6 available · Threshold 12" },
      { label: "SNEAKERS / NS-SN-201", value: "4 available · Threshold 8" }
    ],
    gate: "R3 approval required. Demo mode mein supplier ko PO send nahi hota."
  },
  {
    code: "NETRA",
    name: "NETRA",
    domain: "Procurement & Suppliers",
    status: "DEMO",
    focus: "Matches low-stock signals with supplier lead times, draft PO quantities, and cost baselines.",
    guardrail: "Prepares supplier PO drafts only; R3 human sign-off required before external commit.",
    samplePrompt: "Hoodie reorder ke liye draft PO details dikhao.",
    sampleResponse: "Tiruppur Knitwear ke liye 30 units ka replenishment draft ready hai (₹42,000 incl. demo GST). Owner approval pending hai.",
    evidence: [
      { label: "SUPPLIER", value: "Tiruppur Knitwear (Demo)" },
      { label: "DRAFT TOTAL", value: "30 units · ₹42,000" }
    ],
    gate: "R3 approval gate enforced before vendor transmission."
  },
  {
    code: "CHANAKYA",
    name: "CHANAKYA",
    domain: "Finance & Planning",
    status: "DEMO",
    focus: "Analyzes gross sales, unit margin, receivables ageing, and category inventory value.",
    guardrail: "Read-only financial analysis; never alters ledger entries or triggers payouts.",
    samplePrompt: "Aaj ka gross sales aur margin summary kya hai?",
    sampleResponse: "Demo period mein gross sales ₹21,994 (avg order ₹7,331) aur average margin 52.8% hai. 1 invoice overdue mark hai.",
    evidence: [
      { label: "GROSS SALES", value: "₹21,994 · 3 orders" },
      { label: "AVG MARGIN", value: "52.8% · 1 overdue" }
    ],
    gate: "R0 read-only intelligence · Zero autonomous ledger mutation."
  },
  {
    code: "PHANTOM",
    name: "PHANTOM",
    domain: "Operations & Automation",
    status: "DEMO",
    focus: "Watches cross-module workflow integrity, damaged stock alerts, and channel sync boundaries.",
    guardrail: "Surfaces anomalies and connector gaps transparently; never fakes external sync.",
    samplePrompt: "Channel sync aur stock anomalies check karo.",
    sampleResponse: "POS demo flow active hai; Web Store simulated hai. WhatsApp, Shopify, Amazon aur Flipkart connectors abhi not connected hain.",
    evidence: [
      { label: "DAMAGED STOCK", value: "1 unit logged in demo" },
      { label: "CONNECTORS", value: "4 external not connected" }
    ],
    gate: "R1 diagnostic alert · Honest connector status enforced."
  },
  {
    code: "DHRUV",
    name: "DHRUV",
    domain: "Projects & Execution",
    status: "IMPLEMENTED",
    focus: "Coordinates multi-role handoffs, execution milestones, and R0–R4 permission audit trails.",
    guardrail: "Enforces role-based gates across every consequential workflow and EPC roadmap.",
    samplePrompt: "Pending approvals aur execution audit status dikhao.",
    sampleResponse: "Sabhi demo purchase actions R3 human gate par paused hain. Har state change ke saath actor role aur source evidence linked hai.",
    evidence: [
      { label: "PERMISSION MODEL", value: "R0–R4 active in demo" },
      { label: "AUDIT TRAIL", value: "Role + source linked" }
    ],
    gate: "R4 admin policy · Explicit audit trail across workflows."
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

export const SCREENSHOT_PREVIEWS = [
  {
    id: "dashboard",
    label: "Command Centre",
    title: "Owner Command Centre",
    status: "DEMO",
    src: "/screenshots/01-dashboard.png",
    caption: "Unified daily pulse showing today's sales, pending orders, low-stock SKUs, R3 approvals, and AI Action Center.",
    workspaceNote: "Interactive Demo Preview — Northstar Streetwear"
  },
  {
    id: "inventory",
    label: "Inventory",
    title: "Inventory by Location",
    status: "IMPLEMENTED",
    src: "/screenshots/02-inventory.png",
    caption: "Multi-location stock tracking across flagship stores and warehouses with reorder thresholds and SKU lookup.",
    workspaceNote: "Interactive Demo Preview — Northstar Streetwear"
  },
  {
    id: "orders",
    label: "Orders",
    title: "Order-to-Fulfillment",
    status: "IMPLEMENTED",
    src: "/screenshots/03-orders.png",
    caption: "End-to-end order lifecycle from confirmation and packing verification to dispatch and returns.",
    workspaceNote: "Interactive Demo Preview — Northstar Streetwear"
  },
  {
    id: "purchases",
    label: "Purchases & R3",
    title: "Purchases & R3 Drafts",
    status: "IMPLEMENTED",
    src: "/screenshots/04-purchases-r3.png",
    caption: "Supplier purchase orders gated by R3 human approval before inventory commitment or vendor dispatch.",
    workspaceNote: "Interactive Demo Preview — Northstar Streetwear"
  },
  {
    id: "finance",
    label: "Finance",
    title: "Finance & Receivables",
    status: "DEMO",
    src: "/screenshots/05-finance.png",
    caption: "Receivables tracking, GST-ready invoice totals in INR, and overdue payment visibility.",
    workspaceNote: "Interactive Demo Preview — Northstar Streetwear"
  },
  {
    id: "ai-center",
    label: "Saathi AI",
    title: "Saathi AI Command Center",
    status: "DEMO",
    src: "/screenshots/06-ai-center.png",
    caption: "Six domain-aware AI assistants proposing structured drafts and operational recommendations under R0–R4 rules.",
    workspaceNote: "Interactive Demo Preview — Northstar Streetwear"
  },
  {
    id: "preferences",
    label: "Preferences",
    title: "Workspace & Role Controls",
    status: "IMPLEMENTED",
    src: "/screenshots/07-preferences.png",
    caption: "Role switching, industry pack configuration, bilingual labels, and workspace safety controls.",
    workspaceNote: "Interactive Demo Preview — Northstar Streetwear"
  }
];

export const PLATFORM_FEATURES = [
  {
    id: "command-centre",
    name: "Owner Command Centre",
    title: "Owner Command Centre",
    status: "DEMO",
    what: "Real-time operational summary across sales, pending orders, low-stock SKUs, and R3 approvals.",
    summary: "Real-time operational summary across sales, pending orders, low-stock SKUs, and R3 approvals."
  },
  {
    id: "inventory",
    name: "Multi-Location Inventory",
    title: "Multi-Location Inventory",
    status: "IMPLEMENTED",
    what: "Track stock across flagship retail stores and warehouses with threshold alerts and transfers.",
    summary: "Track stock across flagship retail stores and warehouses with threshold alerts and transfers."
  },
  {
    id: "orders",
    name: "Order-to-Fulfillment",
    title: "Order-to-Fulfillment",
    status: "IMPLEMENTED",
    what: "Manage order confirmation, packing verification, dispatch, and customer returns in one flow.",
    summary: "Manage order confirmation, packing verification, dispatch, and customer returns in one flow."
  },
  {
    id: "purchases-r3",
    name: "Purchases & R3 Approval Gate",
    title: "Purchases & R3 Approval Gate",
    status: "IMPLEMENTED",
    what: "Draft supplier purchase orders and enforce explicit human sign-off before commitment.",
    summary: "Draft supplier purchase orders and enforce explicit human sign-off before commitment."
  },
  {
    id: "pos-billing",
    name: "POS Billing",
    title: "POS Billing",
    status: "IMPLEMENTED",
    what: "Fast counter checkout with INR currency formatting, GST breakdown, and instant stock sync.",
    summary: "Fast counter checkout with INR currency formatting, GST breakdown, and instant stock sync."
  },
  {
    id: "saathi-ai",
    name: "Saathi AI Specialists",
    title: "Saathi AI Specialists",
    status: "DEMO",
    what: "Six domain-focused assistants (ARJUN, Mahira, NETRA, CHANAKYA, PHANTOM, DHRUV) under R0–R4 rules.",
    summary: "Six domain-focused assistants (ARJUN, Mahira, NETRA, CHANAKYA, PHANTOM, DHRUV) under R0–R4 rules."
  }
];

export const INDUSTRY_PACKS = [
  {
    id: "retail-d2c",
    slug: "retail",
    number: "01",
    icon: "▤",
    name: "Retail & D2C",
    status: "IMPLEMENTED",
    summary: "Daily billing, barcode, stock, supplier purchase, customer dues and store operations.",
    whoUses: "Store owners, counter cashiers, inventory managers, and omnichannel retail teams.",
    problemSolved: "Stops disconnected POS billing, Excel stock sheets, and missed reorder points.",
    modules: ["POS & Billing", "Product Catalog", "Inventory", "Orders", "Purchases (R3)"],
    expectedWorkflow: "Scan SKU at counter -> auto-deduct available stock -> track fulfilment -> approve R3 restock draft.",
    demoNote: "Active in current Northstar Streetwear demo workspace."
  },
  {
    id: "fashion-lifestyle",
    slug: "fashion",
    number: "02",
    icon: "✂",
    name: "Fashion & Lifestyle",
    status: "IMPLEMENTED",
    summary: "Sizes, colours, variants, hang-tag identity verification, and online/offline orders.",
    whoUses: "Boutique founders, apparel brands, merchandisers, and showroom staff.",
    problemSolved: "Keeps size/colour stock accurate across showroom racks and online channels.",
    modules: ["Product Identity", "SKU / Barcode", "Inventory", "POS & Billing", "Purchases"],
    expectedWorkflow: "Capture garment hang-tag -> verify SKU & margin -> sync showroom + web stock -> replenish fast movers.",
    demoNote: "Demonstrated with Northstar apparel and footwear SKUs."
  },
  {
    id: "food-qsr",
    slug: "food",
    number: "03",
    icon: "♨",
    name: "Food & QSR",
    status: "PLANNED",
    summary: "Fast counter billing, menu items, kitchen prep queues, and perishable thresholds.",
    whoUses: "Cafe owners, cloud kitchens, counter managers, and shift supervisors.",
    problemSolved: "Eliminates manual KOT handoffs and surprise ingredient stockouts mid-shift.",
    modules: ["High-Velocity POS", "Kitchen Queue", "Ingredient Inventory", "Supplier Reorder"],
    expectedWorkflow: "Take counter/delivery order -> route to prep queue -> deduct batch stock -> trigger morning supplier draft.",
    demoNote: "Planned pack built on shared POS and inventory workflows."
  },
  {
    id: "trading-distribution",
    slug: "distribution",
    number: "04",
    icon: "▣",
    name: "Trading & Distribution",
    status: "PARTIAL",
    summary: "Bulk orders, price lists, B2B receivables, dispatch and multi-warehouse stock.",
    whoUses: "Wholesale distributors, godown managers, field sales reps, and accounts teams.",
    problemSolved: "Prevents dispatch mismatches across warehouses and tracks overdue dealer credit.",
    modules: ["Multi-Location Inventory", "B2B Orders", "Stock Transfers", "Finance & Dues"],
    expectedWorkflow: "Confirm dealer order -> reserve godown stock -> verify barcode dispatch -> monitor credit due dates.",
    demoNote: "Core inventory, order, and transfer workflows available; dealer price lists in progress."
  },
  {
    id: "manufacturing",
    slug: "manufacturing",
    number: "05",
    icon: "⚙",
    name: "Manufacturing",
    status: "PLANNED",
    summary: "Raw material, bill of materials, production stages, wastage, and job costs.",
    whoUses: "Factory owners, production planners, storekeepers, and procurement leads.",
    problemSolved: "Connects raw material stock directly to batch output and vendor replenishment.",
    modules: ["Raw Inventory", "BOM & Work Orders", "Quality Checkpoints", "Purchases (R3)"],
    expectedWorkflow: "Check raw material availability -> convert batch to finished SKUs -> log wastage -> approve vendor POs.",
    demoNote: "Planned pack; procurement R3 gates already established."
  },
  {
    id: "services-agencies",
    slug: "services",
    number: "06",
    icon: "⌂",
    name: "Services & Agencies",
    status: "PLANNED",
    summary: "Client milestones, estimates, retainer invoicing, team tasks, and receivables.",
    whoUses: "Service founders, delivery directors, project leads, and finance coordinators.",
    problemSolved: "Unifies scattered client approvals, delivery milestones, and pending INR invoices.",
    modules: ["Projects & Milestones", "Role Approvals", "Invoicing & Dues", "DHRUV Copilot"],
    expectedWorkflow: "Approve estimate -> track delivery milestones -> issue GST invoice -> monitor client receivables.",
    demoNote: "Planned pack leveraging DHRUV execution and finance ledgers."
  },
  {
    id: "engineering-epc",
    slug: "engineering",
    number: "07",
    icon: "◈",
    name: "Engineering & EPC",
    status: "PLANNED",
    summary: "Site material requisitions, tender-to-cash milestones, and high-value R3 PO approvals.",
    whoUses: "EPC project directors, site engineers, procurement officers, and finance controllers.",
    problemSolved: "Stops unapproved site purchases and material leakage across active project sites.",
    modules: ["Site Requisitions", "Material Transfers", "R3 PO Approvals", "Project Costing"],
    expectedWorkflow: "Submit site material request -> check central yard stock -> route vendor PO through R3 -> verify site receipt.",
    demoNote: "Planned for the upcoming EPC backend pilot."
  }
];

export const MATURITY_CARDS = [
  {
    badge: "IMPLEMENTED IN DEMO",
    tone: "active",
    title: "Core retail workspace",
    description: "Dashboard, product catalog, inventory records, POS interface, order and purchase workflows."
  },
  {
    badge: "DEMO / SIMULATED",
    tone: "demo",
    title: "Saathi & channel previews",
    description: "Scripted assistant, sample analytics, simulated storefront and channel states."
  },
  {
    badge: "PLANNED / CONNECTOR REQUIRED",
    tone: "planned",
    title: "External platforms",
    description: "ERPNext, Medusa v2, live WhatsApp Business, Shopify, Amazon, Flipkart and payment rails."
  },
  {
    badge: "FUTURE EDITIONS",
    tone: "planned",
    title: "Industry expansion",
    description: "Distribution, manufacturing, food service, engineering and services workflows."
  }
];

export const ADOPTION_STEPS = [
  {
    step: "STEP 01",
    title: "Tell us about your business",
    description: "Retail, wholesale, manufacturing or services. Choose your business type and locations."
  },
  {
    step: "STEP 02",
    title: "Bring your products & records",
    description: "Prepare catalog, SKU, pricing, opening stock and customer records."
  },
  {
    step: "STEP 03",
    title: "Set up your team",
    description: "Assign roles, approval permissions and everyday responsibilities."
  },
  {
    step: "STEP 04",
    title: "Run your daily workflow",
    description: "Sell, track, purchase and review business performance in one place."
  }
];

export const TRUST_CARDS = [
  {
    variant: "dark",
    eyebrow: "OWNER CONTROL / R0–R4",
    title: "High-risk action needs the right approval.",
    description:
      "Saathi can prepare suggestions and drafts. The current demo enforces human approval gates for purchase actions. No supplier order is externally transmitted in demo mode.",
    points: [
      { icon: "✓", label: "Role-based actions" },
      { icon: "✓", label: "Approval trail" },
      { icon: "✓", label: "Source-linked suggestions" },
      { icon: "✓", label: "Demo status visible" }
    ]
  },
  {
    variant: "light",
    eyebrow: "PLATFORM / DEVELOPER ECOSYSTEM",
    title: "One business foundation. More ways to connect.",
    description:
      "Designed to work with existing tools and external services through explicit connectors. Each integration is shown as planned or not connected until implemented and verified.",
    points: [
      { icon: "↗", label: "API-ready architecture" },
      { icon: "↗", label: "Commerce connectors" },
      { icon: "↗", label: "ERP & accounting" },
      { icon: "↗", label: "Payments & messaging" }
    ]
  }
];
