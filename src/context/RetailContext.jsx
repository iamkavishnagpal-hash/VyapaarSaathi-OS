import React, { createContext, useContext, useState, useEffect } from "react";
import {
  initialStores,
  initialProducts,
  initialCustomers,
  initialOrders,
  initialEvents,
  initialPurchases,
  initialTransfers,
  initialReturns
} from "../data/initialData";
import { translations } from "../data/translations";
import {
  DEMO_WORKSPACE_NAME,
  approvePurchaseDraft,
  clearAllDemoRecords,
  computeAvailableStock,
  computeDemoPayloadHash,
  computeOrderTotals,
  computePurchaseDraftTotals,
  createStableId,
  loadDemoRecord,
  saveDemoRecord,
  transitionOrderState,
  transitionPaymentState
} from "../services/dataAdapter";

const RetailContext = createContext();

const loadPref = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

export const RetailProvider = ({ children }) => {
  const storage = typeof window !== "undefined" ? window.localStorage : null;

  // Preferences (stored separately from authoritative/demo business records)
  const [lang, setLang] = useState(() => loadPref("ros_lang", "en"));
  const [role, setRole] = useState(() => loadPref("ros_role", "Store Owner"));
  const [themePreference, setThemePreference] = useState(() => loadPref("ros_theme_pref", "dark"));
  const [themeMode, setThemeMode] = useState("dark");
  const [accessibilityMode, setAccessibilityMode] = useState(() => loadPref("ros_access_mode", "standard"));
  const [reducedMotion, setReducedMotion] = useState(() => loadPref("ros_reduced_motion", false));
  const [activeIndustryPack, setActiveIndustryPack] = useState("retail");

  // Demo Business Records (isolated under vs_demo_v2_*)
  const [stores, setStores] = useState(() => loadDemoRecord(storage, "stores", initialStores));
  const [currentStoreId, setCurrentStoreId] = useState(() => loadPref("ros_current_store_id", "loc-del"));

  const [products, setProducts] = useState(() => {
    const loaded = loadDemoRecord(storage, "products", initialProducts);
    return loaded.map((p) => ({
      ...p,
      reservedQty: p.reservedQty || 0,
      availableQty: computeAvailableStock(p.stockQty, p.reservedQty || 0),
      inTransitQty: p.inTransitQty || 0,
      damagedQty: p.damagedQty || 0
    }));
  });

  const [customers, setCustomers] = useState(() => loadDemoRecord(storage, "customers", initialCustomers));
  const [purchases, setPurchases] = useState(() => loadDemoRecord(storage, "purchases", initialPurchases));
  const [transfers, setTransfers] = useState(() => loadDemoRecord(storage, "transfers", initialTransfers));
  const [returns, setReturns] = useState(() => loadDemoRecord(storage, "returns", initialReturns));
  const [orders, setOrders] = useState(() => loadDemoRecord(storage, "orders", initialOrders));
  const [events, setEvents] = useState(() => loadDemoRecord(storage, "events", initialEvents));

  // POS Billing Cart State
  const [cart, setCart] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [cartDiscount, setCartDiscount] = useState(0);

  // Global UI Overlays & Modals
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isCaptureModalOpen, setIsCaptureModalOpen] = useState(false);
  const [isScannerModalOpen, setIsScannerModalOpen] = useState(false);
  const [scannerMode, setScannerMode] = useState("Sale");
  const [isIdentityModalOpen, setIsIdentityModalOpen] = useState(false);
  const [identityProduct, setIdentityProduct] = useState(null);
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState(false);

  const [globalSearchQuery, setGlobalSearchQuery] = useState("");
  const [toasts, setToasts] = useState([]);

  // Theme & Accessibility Synchronizer
  useEffect(() => {
    let resolvedTheme = themePreference;
    if (themePreference === "system" && typeof window !== "undefined") {
      resolvedTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    setThemeMode(resolvedTheme);
    document.documentElement.setAttribute("data-theme", resolvedTheme);
    document.documentElement.setAttribute("data-accessibility", accessibilityMode);
    document.documentElement.setAttribute("data-reduced-motion", reducedMotion ? "true" : "false");

    localStorage.setItem("ros_lang", JSON.stringify(lang));
    localStorage.setItem("ros_role", JSON.stringify(role));
    localStorage.setItem("ros_theme_pref", JSON.stringify(themePreference));
    localStorage.setItem("ros_access_mode", JSON.stringify(accessibilityMode));
    localStorage.setItem("ros_reduced_motion", JSON.stringify(reducedMotion));
    localStorage.setItem("ros_current_store_id", JSON.stringify(currentStoreId));
  }, [lang, role, themePreference, accessibilityMode, reducedMotion, currentStoreId]);

  // Persist Demo Records (isolated from preferences)
  useEffect(() => {
    saveDemoRecord(storage, "products", products);
    saveDemoRecord(storage, "orders", orders);
    saveDemoRecord(storage, "customers", customers);
    saveDemoRecord(storage, "purchases", purchases);
    saveDemoRecord(storage, "transfers", transfers);
    saveDemoRecord(storage, "returns", returns);
    saveDemoRecord(storage, "events", events);
    saveDemoRecord(storage, "stores", stores);
  }, [storage, products, orders, customers, purchases, transfers, returns, events, stores]);

  const currentStore = stores.find((s) => s.id === currentStoreId) || stores[0];

  const addToast = (message, type = "info") => {
    const id = createStableId("toast");
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 4000);
  };

  const t = (key) => translations[lang]?.[key] || translations.en?.[key] || key;

  const logEvent = (type, productTitle, qtyChange, newQty, note = "") => {
    const newEvt = {
      id: createStableId("evt"),
      timestamp: new Date().toISOString(),
      type,
      productTitle,
      qtyChange,
      newQty,
      actor: `${role} (${currentStore.name})`,
      channel: currentStore.name,
      note,
      isDemoData: true
    };
    setEvents((prev) => [newEvt, ...prev]);
  };

  const resetDemoData = () => {
    clearAllDemoRecords(storage);
    setStores(initialStores);
    setProducts(initialProducts);
    setCustomers(initialCustomers);
    setPurchases(initialPurchases);
    setTransfers(initialTransfers);
    setReturns(initialReturns);
    setOrders(initialOrders);
    setEvents(initialEvents);
    setCurrentStoreId("loc-del");
    setCart([]);
    addToast("Demo Workspace reset to Northstar Streetwear baseline.", "info");
  };

  // Stock Reservation Engine
  const reserveStock = (productId, qtyToReserve) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const newReserved = (p.reservedQty || 0) + qtyToReserve;
          const newAvailable = computeAvailableStock(p.stockQty, newReserved);
          logEvent("STOCK_RESERVE", p.title, qtyToReserve, newAvailable, "Demo order reservation");
          return { ...p, reservedQty: newReserved, availableQty: newAvailable };
        }
        return p;
      })
    );
    addToast(`Reserved ${qtyToReserve} units (Demo)`, "info");
  };

  const releaseStock = (productId, qtyToRelease) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const newReserved = Math.max(0, (p.reservedQty || 0) - qtyToRelease);
          const newAvailable = computeAvailableStock(p.stockQty, newReserved);
          return { ...p, reservedQty: newReserved, availableQty: newAvailable };
        }
        return p;
      })
    );
  };

  // Product CRUD
  const addProduct = (prodData) => {
    const stockQtyVal = Number(prodData.stockQty) || 0;
    const prodId = createStableId("prod");
    const newProd = {
      id: prodId,
      storeId: currentStoreId,
      title: prodData.title || "Untitled Product",
      brand: prodData.brand || "Northstar Streetwear",
      category: prodData.category || "Apparel",
      subCategory: prodData.subCategory || "General",
      sku: prodData.sku || `NS-${prodId.slice(-4).toUpperCase()}`,
      barcode: prodData.barcode || `8904${Math.floor(10000000 + Math.random() * 90000000)}`,
      qrCode: `QR-${prodId}`,
      costPrice: Number(prodData.costPrice) || 0,
      sellingPrice: Number(prodData.sellingPrice) || 0,
      stockQty: stockQtyVal,
      reservedQty: 0,
      availableQty: stockQtyVal,
      inTransitQty: 0,
      damagedQty: 0,
      lowStockThreshold: Number(prodData.lowStockThreshold) || 10,
      reorderQty: Number(prodData.reorderQty) || 25,
      gstRate: Number(prodData.gstRate) || 12,
      manufacturer: prodData.manufacturer || "Northstar Partner Mill",
      model: prodData.model || "Standard",
      color: prodData.color || "Default",
      size: prodData.size || "Standard",
      aiConfidence: prodData.aiConfidence || { brand: 95, title: 95, category: 94, color: 92, price: 90, overall: 94 },
      isVerified: true,
      isDemoData: true,
      productHealthScore: 95,
      dataCompleteness: 100,
      locationStock: {
        [currentStoreId]: { onHand: stockQtyVal, reserved: 0, inTransit: 0, damaged: 0 }
      },
      variants: prodData.variants || [{ size: "Standard", color: "Default", stock: stockQtyVal }],
      timeline: [
        { date: new Date().toLocaleString(), type: "Received", location: currentStore.code, qty: stockQtyVal, note: "Added in Demo Mode" }
      ]
    };

    setProducts((prev) => [newProd, ...prev]);
    logEvent("ADD_PRODUCT", newProd.title, newProd.stockQty, newProd.stockQty, "Added to demo catalog");
    addToast(`Registered "${newProd.title}" (Demo)`, "success");
    return newProd;
  };

  const adjustStock = (productId, deltaQty, reason = "Manual Adjustment") => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const updatedStock = Math.max(0, p.stockQty + deltaQty);
          const updatedAvailable = computeAvailableStock(updatedStock, p.reservedQty || 0);
          logEvent(deltaQty > 0 ? "STOCK_IN" : "STOCK_OUT", p.title, deltaQty, updatedStock, reason);
          return {
            ...p,
            stockQty: updatedStock,
            availableQty: updatedAvailable,
            timeline: [
              { date: new Date().toLocaleString(), type: deltaQty > 0 ? "Received" : "Adjusted", location: currentStore.code, qty: deltaQty, note: reason },
              ...(p.timeline || [])
            ]
          };
        }
        return p;
      })
    );
    addToast(`Stock updated (${deltaQty > 0 ? "+" : ""}${deltaQty})`, "info");
  };

  // Separate Order & Payment State Machines
  const updateOrderStatus = (orderId, nextOrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? transitionOrderState(o, nextOrderStatus) : o))
    );
    logEvent("ORDER_STATE_CHANGE", orderId, 0, 0, `Order status -> ${nextOrderStatus}`);
    addToast(`Order status updated to ${nextOrderStatus}`, "info");
  };

  const updatePaymentStatus = (orderId, nextPaymentStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? transitionPaymentState(o, nextPaymentStatus) : o))
    );
    logEvent("PAYMENT_STATE_CHANGE", orderId, 0, 0, `Payment status -> ${nextPaymentStatus}`);
    addToast(`Payment status updated to ${nextPaymentStatus}`, "info");
  };

  // R3 Gated Purchase Draft Creation & Approval
  const createPurchaseDraft = ({ supplier, sku, productTitle, qty, unitCost, gstRate = 12, reason }) => {
    const totals = computePurchaseDraftTotals(qty, unitCost, gstRate);
    const poNumber = `PO-NS-${Math.floor(1000 + Math.random() * 9000)}`;
    const draft = {
      id: createStableId("po"),
      poNumber,
      supplier,
      sku,
      productTitle,
      qty: Number(qty),
      unitCost: Number(unitCost),
      gstRate,
      baseAmount: totals.baseAmount,
      gstAmount: totals.gstAmount,
      totalAmount: totals.totalAmount,
      orderDate: new Date().toISOString().split("T")[0],
      expectedDelivery: "7 days (Est.)",
      reason: reason || "Low-stock replenishment suggestion",
      riskTier: "R3",
      status: "Draft — Approval Required",
      payloadHash: computeDemoPayloadHash({ supplier, sku, qty: Number(qty), totalAmount: totals.totalAmount }),
      isDemoData: true
    };
    setPurchases((prev) => [draft, ...prev]);
    logEvent("PO_DRAFT_CREATED", productTitle, qty, qty, `${poNumber} created as R3 Draft`);
    addToast(`Draft ${poNumber} created — human approval required`, "info");
    return draft;
  };

  const approvePurchaseOrder = (poId) => {
    const target = purchases.find((p) => p.id === poId);
    if (!target) return { ok: false, error: "Purchase draft not found." };
    const result = approvePurchaseDraft(target, role, createStableId("idem"));
    if (!result.ok) {
      addToast(result.error, "error");
      return result;
    }
    setPurchases((prev) => prev.map((p) => (p.id === poId ? result.record : p)));
    logEvent("PO_APPROVED_DEMO", target.productTitle, target.qty, target.qty, `${target.poNumber} approved by ${role} (Demo Queue — not sent externally)`);
    addToast(`${target.poNumber} approved by ${role} (Demo Mode — not transmitted externally)`, "success");
    return result;
  };

  // Cart Management
  const addToCart = (product) => {
    setCart((prev) => {
      const idx = prev.findIndex((item) => item.product.id === product.id);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx].qty += 1;
        return updated;
      }
      return [...prev, { product, qty: 1, unitPrice: product.sellingPrice, gstRate: product.gstRate }];
    });
    addToast(`Added "${product.title}" to cart`, "info");
  };

  const updateCartQty = (productId, qty) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) => prev.map((item) => (item.product.id === productId ? { ...item, qty } : item)));
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
    setSelectedCustomer(null);
    setCartDiscount(0);
  };

  // POS Checkout with deterministic totals & separate order/payment state
  const completeCheckout = (paymentMethod = "UPI") => {
    if (cart.length === 0) return null;

    const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const discountAmt = (subtotal * cartDiscount) / 100;
    const totals = computeOrderTotals(cart, discountAmt);
    const orderId = createStableId("ord");
    const orderNumber = `NS-2026-${Math.floor(2000 + Math.random() * 7999)}`;

    const newOrder = {
      id: orderId,
      orderNumber,
      customerName: selectedCustomer ? selectedCustomer.name : "Walk-in Customer (Demo)",
      storeId: currentStoreId,
      channel: "Walk-in POS",
      date: new Date().toLocaleString(),
      totalAmount: totals.grandTotal,
      paymentMethod,
      orderStatus: "Delivered",
      paymentStatus: "Paid",
      reservationStatus: "Committed",
      itemCount: cart.reduce((acc, item) => acc + item.qty, 0),
      isDemoData: true,
      items: cart.map((i) => ({ productId: i.product.id, sku: i.product.sku, title: i.product.title, qty: i.qty, unitPrice: i.unitPrice }))
    };

    cart.forEach((item) => {
      adjustStock(item.product.id, -item.qty, `POS Order ${newOrder.orderNumber}`);
    });

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    addToast(`Demo Order ${newOrder.orderNumber} recorded`, "success");
    return newOrder;
  };

  const openProductIdentity = (product) => {
    setIdentityProduct(product);
    setIsIdentityModalOpen(true);
  };

  const openScanner = (mode = "Sale") => {
    setScannerMode(mode);
    setIsScannerModalOpen(true);
  };

  return (
    <RetailContext.Provider
      value={{
        isDemoMode: true,
        demoWorkspaceName: DEMO_WORKSPACE_NAME,
        activeIndustryPack,
        setActiveIndustryPack,
        resetDemoData,
        lang,
        setLang,
        role,
        setRole,
        themePreference,
        setThemePreference,
        themeMode,
        accessibilityMode,
        setAccessibilityMode,
        reducedMotion,
        setReducedMotion,
        stores,
        currentStoreId,
        setCurrentStoreId,
        currentStore,
        products,
        addProduct,
        adjustStock,
        reserveStock,
        releaseStock,
        customers,
        purchases,
        createPurchaseDraft,
        approvePurchaseOrder,
        transfers,
        returns,
        orders,
        updateOrderStatus,
        updatePaymentStatus,
        events,
        cart,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        selectedCustomer,
        setSelectedCustomer,
        cartDiscount,
        setCartDiscount,
        completeCheckout,
        isCommandPaletteOpen,
        setIsCommandPaletteOpen,
        isCaptureModalOpen,
        setIsCaptureModalOpen,
        isScannerModalOpen,
        setIsScannerModalOpen,
        scannerMode,
        openScanner,
        isIdentityModalOpen,
        setIsIdentityModalOpen,
        identityProduct,
        openProductIdentity,
        isVoiceModalOpen,
        setIsVoiceModalOpen,
        globalSearchQuery,
        setGlobalSearchQuery,
        toasts,
        addToast,
        t,
        logEvent
      }}
    >
      {children}
    </RetailContext.Provider>
  );
};

export const useRetail = () => {
  const context = useContext(RetailContext);
  if (!context) {
    throw new Error("useRetail must be used within a RetailProvider");
  }
  return context;
};
