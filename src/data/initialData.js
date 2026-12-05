import { computeAvailableStock, computeDemoPayloadHash, computePurchaseDraftTotals } from "../services/dataAdapter.js";

// Synthetic Demo Fixtures for "Northstar Streetwear — Demo Workspace"
// All records carry isDemoData: true and are persisted only in browser localStorage for demo walkthroughs.

export const initialStores = [
  {
    id: "loc-del",
    name: "Northstar Flagship — Delhi",
    type: "Flagship Store",
    location: "Connaught Place, New Delhi",
    code: "NS-DEL",
    contact: "+91 98100 00001 (Demo)",
    isWarehouse: false,
    isDemoData: true
  },
  {
    id: "loc-blr",
    name: "Northstar Outlet — Bengaluru",
    type: "Retail Outlet",
    location: "Indiranagar, Bengaluru",
    code: "NS-BLR",
    contact: "+91 98200 00002 (Demo)",
    isWarehouse: false,
    isDemoData: true
  },
  {
    id: "loc-wh",
    name: "Northstar Central Hub — Bhiwandi",
    type: "Master Warehouse",
    location: "Bhiwandi, Maharashtra",
    code: "NS-WH1",
    contact: "+91 98300 00003 (Demo)",
    isWarehouse: true,
    isDemoData: true
  }
];

const rawProducts = [
  {
    id: "prod-ns-101",
    storeId: "loc-del",
    title: "Northstar Heavyweight Oversized Hoodie",
    brand: "Northstar Streetwear",
    category: "Apparel",
    subCategory: "Hoodies & Fleece",
    sku: "NS-HD-001",
    barcode: "890400100101",
    qrCode: "QR-NS-HD-001",
    costPrice: 1250,
    sellingPrice: 2999,
    stockQty: 8,
    reservedQty: 2,
    inTransitQty: 12,
    damagedQty: 0,
    lowStockThreshold: 12,
    reorderQty: 30,
    gstRate: 12,
    supplierName: "Tiruppur Knitwear Collective (Demo)",
    manufacturer: "Tiruppur Knitwear Collective",
    model: "AW26 Heavy Fleece 420GSM",
    color: "Washed Charcoal",
    size: "L",
    aiConfidence: { brand: 98, title: 97, category: 96, color: 95, price: 96, overall: 96 },
    isVerified: true,
    isDemoData: true,
    productHealthScore: 96,
    dataCompleteness: 100,
    locationStock: {
      "loc-del": { onHand: 4, reserved: 2, inTransit: 6, damaged: 0 },
      "loc-blr": { onHand: 2, reserved: 0, inTransit: 6, damaged: 0 },
      "loc-wh": { onHand: 2, reserved: 0, inTransit: 0, damaged: 0 }
    },
    variants: [
      { size: "M", color: "Washed Charcoal", stock: 2 },
      { size: "L", color: "Washed Charcoal", stock: 4 },
      { size: "XL", color: "Washed Charcoal", stock: 2 }
    ],
    timeline: [
      { date: "2026-12-03 11:00", type: "Transfer", location: "NS-WH1 -> NS-DEL", qty: 6, note: "Replenishment batch #TR-401" },
      { date: "2026-12-04 16:40", type: "Reserved", location: "NS-DEL", qty: -2, note: "Reserved for Order NS-2026-1042" }
    ]
  },
  {
    id: "prod-ns-102",
    storeId: "loc-del",
    title: "Northstar Ripstop Utility Cargo",
    brand: "Northstar Streetwear",
    category: "Apparel",
    subCategory: "Bottomwear",
    sku: "NS-CG-002",
    barcode: "890400100102",
    qrCode: "QR-NS-CG-002",
    costPrice: 1100,
    sellingPrice: 2499,
    stockQty: 26,
    reservedQty: 3,
    inTransitQty: 0,
    damagedQty: 1,
    lowStockThreshold: 10,
    reorderQty: 25,
    gstRate: 12,
    supplierName: "Surat Denim & Twill Works (Demo)",
    manufacturer: "Surat Denim & Twill Works",
    model: "Utility Ripstop v2",
    color: "Olive Slate",
    size: "32",
    aiConfidence: { brand: 99, title: 97, category: 96, color: 94, price: 95, overall: 96 },
    isVerified: true,
    isDemoData: true,
    productHealthScore: 95,
    dataCompleteness: 98,
    locationStock: {
      "loc-del": { onHand: 10, reserved: 2, inTransit: 0, damaged: 0 },
      "loc-blr": { onHand: 8, reserved: 1, inTransit: 0, damaged: 1 },
      "loc-wh": { onHand: 8, reserved: 0, inTransit: 0, damaged: 0 }
    },
    variants: [
      { size: "30", color: "Olive Slate", stock: 8 },
      { size: "32", color: "Olive Slate", stock: 10 },
      { size: "34", color: "Olive Slate", stock: 8 }
    ],
    timeline: [
      { date: "2026-12-02 10:15", type: "Received", location: "NS-WH1", qty: 20, note: "GRN-2026-089 verified" },
      { date: "2026-12-04 14:20", type: "Damaged", location: "NS-BLR", qty: -1, note: "Zipper defect flagged during QC" }
    ]
  },
  {
    id: "prod-ns-103",
    storeId: "loc-del",
    title: "Northstar Boxy Drop-Shoulder Tee",
    brand: "Northstar Streetwear",
    category: "Apparel",
    subCategory: "T-Shirts",
    sku: "NS-TS-003",
    barcode: "890400100103",
    qrCode: "QR-NS-TS-003",
    costPrice: 480,
    sellingPrice: 1299,
    stockQty: 54,
    reservedQty: 4,
    inTransitQty: 10,
    damagedQty: 0,
    lowStockThreshold: 15,
    reorderQty: 40,
    gstRate: 12,
    supplierName: "Tiruppur Knitwear Collective (Demo)",
    manufacturer: "Tiruppur Knitwear Collective",
    model: "240GSM Combed Jersey",
    color: "Ecru Off-White",
    size: "L",
    aiConfidence: { brand: 99, title: 98, category: 98, color: 97, price: 97, overall: 98 },
    isVerified: true,
    isDemoData: true,
    productHealthScore: 99,
    dataCompleteness: 100,
    locationStock: {
      "loc-del": { onHand: 20, reserved: 2, inTransit: 5, damaged: 0 },
      "loc-blr": { onHand: 14, reserved: 2, inTransit: 5, damaged: 0 },
      "loc-wh": { onHand: 20, reserved: 0, inTransit: 0, damaged: 0 }
    },
    variants: [
      { size: "S", color: "Ecru Off-White", stock: 14 },
      { size: "M", color: "Ecru Off-White", stock: 20 },
      { size: "L", color: "Ecru Off-White", stock: 20 }
    ],
    timeline: [
      { date: "2026-12-01 09:30", type: "Received", location: "NS-WH1", qty: 40, note: "Opening demo stock" }
    ]
  },
  {
    id: "prod-ns-104",
    storeId: "loc-blr",
    title: "Northstar Court Low Sneakers",
    brand: "Northstar Footwear",
    category: "Footwear",
    subCategory: "Sneakers",
    sku: "NS-SN-201",
    barcode: "890400200201",
    qrCode: "QR-NS-SN-201",
    costPrice: 2100,
    sellingPrice: 4499,
    stockQty: 6,
    reservedQty: 2,
    inTransitQty: 10,
    damagedQty: 0,
    lowStockThreshold: 8,
    reorderQty: 20,
    gstRate: 18,
    supplierName: "Agra Vulcanized Footwear Pvt Ltd (Demo)",
    manufacturer: "Agra Vulcanized Footwear",
    model: "Court Low v3",
    color: "Chalk / Cobalt",
    size: "UK 9",
    aiConfidence: { brand: 98, title: 97, category: 99, color: 96, price: 95, overall: 97 },
    isVerified: true,
    isDemoData: true,
    productHealthScore: 94,
    dataCompleteness: 100,
    locationStock: {
      "loc-del": { onHand: 2, reserved: 0, inTransit: 5, damaged: 0 },
      "loc-blr": { onHand: 3, reserved: 2, inTransit: 5, damaged: 0 },
      "loc-wh": { onHand: 1, reserved: 0, inTransit: 0, damaged: 0 }
    },
    variants: [
      { size: "UK 8", color: "Chalk / Cobalt", stock: 2 },
      { size: "UK 9", color: "Chalk / Cobalt", stock: 3 },
      { size: "UK 10", color: "Chalk / Cobalt", stock: 1 }
    ],
    timeline: [
      { date: "2026-12-04 12:10", type: "Sold", location: "NS-BLR", qty: -2, note: "Order NS-2026-1041" },
      { date: "2026-12-04 17:00", type: "Reserved", location: "NS-BLR", qty: -2, note: "Held for WhatsApp Order NS-2026-1043" }
    ]
  },
  {
    id: "prod-ns-105",
    storeId: "loc-blr",
    title: "Northstar Trail Runner Knit",
    brand: "Northstar Footwear",
    category: "Footwear",
    subCategory: "Runners",
    sku: "NS-RN-202",
    barcode: "890400200202",
    qrCode: "QR-NS-RN-202",
    costPrice: 1850,
    sellingPrice: 3899,
    stockQty: 22,
    reservedQty: 1,
    inTransitQty: 0,
    damagedQty: 0,
    lowStockThreshold: 8,
    reorderQty: 20,
    gstRate: 18,
    supplierName: "Agra Vulcanized Footwear Pvt Ltd (Demo)",
    manufacturer: "Agra Vulcanized Footwear",
    model: "Trail Matrix",
    color: "Graphite / Lime",
    size: "UK 9",
    aiConfidence: { brand: 98, title: 97, category: 98, color: 95, price: 95, overall: 97 },
    isVerified: false,
    isDemoData: true,
    productHealthScore: 86,
    dataCompleteness: 88,
    locationStock: {
      "loc-del": { onHand: 8, reserved: 0, inTransit: 0, damaged: 0 },
      "loc-blr": { onHand: 8, reserved: 1, inTransit: 0, damaged: 0 },
      "loc-wh": { onHand: 6, reserved: 0, inTransit: 0, damaged: 0 }
    },
    variants: [
      { size: "UK 8", color: "Graphite / Lime", stock: 10 },
      { size: "UK 9", color: "Graphite / Lime", stock: 12 }
    ],
    timeline: [
      { date: "2026-12-02 15:00", type: "Received", location: "NS-WH1", qty: 22, note: "Awaiting final barcode QC sign-off" }
    ]
  }
];

export const initialProducts = rawProducts.map((p) => ({
  ...p,
  availableQty: computeAvailableStock(p.stockQty, p.reservedQty)
}));

export const initialCustomers = [
  { id: "cust-ns-1", name: "Aarav Mehta", phone: "+91 98111 00101", email: "aarav.demo@northstar.invalid", tier: "Repeat", totalSpend: 14995, totalOrders: 4, isDemoData: true },
  { id: "cust-ns-2", name: "Rohan Verma", phone: "+91 98222 00202", email: "rohan.demo@northstar.invalid", tier: "New", totalSpend: 4499, totalOrders: 1, isDemoData: true },
  { id: "cust-ns-3", name: "Ananya Iyer", phone: "+91 98333 00303", email: "ananya.demo@northstar.invalid", tier: "VIP", totalSpend: 21400, totalOrders: 6, isDemoData: true }
];

export const initialOrders = [
  {
    id: "ord-ns-1041",
    orderNumber: "NS-2026-1041",
    customerName: "Rohan Verma",
    storeId: "loc-blr",
    channel: "Walk-in POS",
    date: "2026-12-05 10:15",
    totalAmount: 4499,
    paymentMethod: "UPI",
    orderStatus: "Delivered",
    paymentStatus: "Paid",
    reservationStatus: "Committed",
    itemCount: 1,
    isDemoData: true,
    items: [
      { productId: "prod-ns-104", sku: "NS-SN-201", title: "Northstar Court Low Sneakers", qty: 1, unitPrice: 4499 }
    ]
  },
  {
    id: "ord-ns-1042",
    orderNumber: "NS-2026-1042",
    customerName: "Aarav Mehta",
    storeId: "loc-del",
    channel: "Web Storefront",
    date: "2026-12-05 11:30",
    totalAmount: 8497,
    paymentMethod: "Card",
    orderStatus: "Packing",
    paymentStatus: "Authorized",
    reservationStatus: "Reserved (2 units)",
    itemCount: 3,
    isDemoData: true,
    items: [
      { productId: "prod-ns-101", sku: "NS-HD-001", title: "Northstar Heavyweight Oversized Hoodie", qty: 2, unitPrice: 2999 },
      { productId: "prod-ns-102", sku: "NS-CG-002", title: "Northstar Ripstop Utility Cargo", qty: 1, unitPrice: 2499 }
    ]
  },
  {
    id: "ord-ns-1043",
    orderNumber: "NS-2026-1043",
    customerName: "Ananya Iyer",
    storeId: "loc-blr",
    channel: "WhatsApp Order",
    date: "2026-12-04 18:45",
    totalAmount: 8998,
    paymentMethod: "Payment Link (Net-2)",
    orderStatus: "Confirmed",
    paymentStatus: "Overdue",
    reservationStatus: "Reserved (2 units)",
    itemCount: 2,
    isDemoData: true,
    items: [
      { productId: "prod-ns-104", sku: "NS-SN-201", title: "Northstar Court Low Sneakers", qty: 2, unitPrice: 4499 }
    ]
  }
];

const draft1Totals = computePurchaseDraftTotals(30, 1250, 12);
const draft2Totals = computePurchaseDraftTotals(20, 2100, 18);

export const initialPurchases = [
  {
    id: "po-ns-01",
    poNumber: "PO-NS-2026-01",
    supplier: "Tiruppur Knitwear Collective (Demo)",
    sku: "NS-HD-001",
    productTitle: "Northstar Heavyweight Oversized Hoodie",
    qty: 30,
    unitCost: 1250,
    gstRate: 12,
    baseAmount: draft1Totals.baseAmount,
    gstAmount: draft1Totals.gstAmount,
    totalAmount: draft1Totals.totalAmount,
    orderDate: "2026-12-05",
    expectedDelivery: "2026-12-11",
    reason: "Available stock (6 units) is below threshold (12). Projected stockout in 4 days at current velocity.",
    riskTier: "R3",
    status: "Draft — Approval Required",
    payloadHash: computeDemoPayloadHash({
      supplier: "Tiruppur Knitwear Collective (Demo)",
      sku: "NS-HD-001",
      qty: 30,
      totalAmount: draft1Totals.totalAmount
    }),
    isDemoData: true
  },
  {
    id: "po-ns-02",
    poNumber: "PO-NS-2026-02",
    supplier: "Agra Vulcanized Footwear Pvt Ltd (Demo)",
    sku: "NS-SN-201",
    productTitle: "Northstar Court Low Sneakers",
    qty: 20,
    unitCost: 2100,
    gstRate: 18,
    baseAmount: draft2Totals.baseAmount,
    gstAmount: draft2Totals.gstAmount,
    totalAmount: draft2Totals.totalAmount,
    orderDate: "2026-12-05",
    expectedDelivery: "2026-12-12",
    reason: "Available stock (4 units) is below threshold (8) across Delhi and Bengaluru.",
    riskTier: "R3",
    status: "Draft — Approval Required",
    payloadHash: computeDemoPayloadHash({
      supplier: "Agra Vulcanized Footwear Pvt Ltd (Demo)",
      sku: "NS-SN-201",
      qty: 20,
      totalAmount: draft2Totals.totalAmount
    }),
    isDemoData: true
  },
  {
    id: "po-ns-00",
    poNumber: "PO-NS-2026-00",
    supplier: "Surat Denim & Twill Works (Demo)",
    sku: "NS-CG-002",
    productTitle: "Northstar Ripstop Utility Cargo",
    qty: 20,
    unitCost: 1100,
    gstRate: 12,
    baseAmount: 22000,
    gstAmount: 2640,
    totalAmount: 24640,
    orderDate: "2026-11-28",
    expectedDelivery: "2026-12-02",
    reason: "Scheduled monthly restock",
    riskTier: "R3",
    status: "Received",
    approvedByRole: "Store Owner",
    isDemoData: true
  }
];

export const initialEvents = [
  {
    id: "evt-ns-1",
    timestamp: "2026-12-05 11:30",
    type: "inventory.reservation.requested",
    summary: "Reserved 2x NS-HD-001 and 1x NS-CG-002 for Order NS-2026-1042",
    isDemoData: true
  }
];

export const initialTransfers = [];
export const initialReturns = [];
