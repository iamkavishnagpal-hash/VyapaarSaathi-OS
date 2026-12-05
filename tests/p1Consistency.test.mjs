import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import esbuild from "esbuild";
import React from "react";
import ReactDOMServer from "react-dom/server";
import { initialCustomers, initialOrders, initialProducts, initialPurchases } from "../src/data/initialData.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const requireFromTest = createRequire(import.meta.url);

const loadComponentWithMocks = async (relativePath, mockContextValue) => {
  const entryPath = path.join(rootDir, relativePath);
  const contextPath = path.join(rootDir, "src", "context", "RetailContext.jsx");
  globalThis.__TEST_P1_CONTEXT__ = mockContextValue;

  const result = await esbuild.build({
    entryPoints: [entryPath],
    bundle: true,
    write: false,
    format: "cjs",
    platform: "node",
    jsx: "automatic",
    external: ["react", "react-dom", "react-router-dom", "lucide-react", "framer-motion"],
    plugins: [
      {
        name: "mock-retail-context-p1",
        setup(build) {
          build.onResolve({ filter: /RetailContext/ }, () => ({
            path: contextPath,
            namespace: "mock-retail-ctx-p1"
          }));
          build.onLoad({ filter: /.*/, namespace: "mock-retail-ctx-p1" }, () => ({
            contents: "export const useRetail = () => globalThis.__TEST_P1_CONTEXT__;",
            loader: "js"
          }));
        }
      }
    ]
  });

  const mod = { exports: {} };
  const fn = new Function("require", "module", "exports", result.outputFiles[0].text);
  fn(requireFromTest, mod, mod.exports);
  return mod.exports;
};

test("P1-1: INR currency consistency across Customer360, Analytics, Finance, Superpowers, and VoiceOS", async () => {
  const { Customer360View } = await loadComponentWithMocks("src/views/Customer360View.jsx", {
    customers: initialCustomers,
    orders: initialOrders,
    addToast: () => {}
  });
  const custHtml = ReactDOMServer.renderToStaticMarkup(React.createElement(Customer360View));
  assert.match(custHtml, /₹14,995\.00/);
  assert.doesNotMatch(custHtml, /\$\d/);

  const { AnalyticsView } = await loadComponentWithMocks("src/views/AnalyticsView.jsx", {
    products: initialProducts,
    orders: initialOrders
  });
  const analyticsHtml = ReactDOMServer.renderToStaticMarkup(React.createElement(AnalyticsView));
  assert.match(analyticsHtml, /₹/);
  assert.doesNotMatch(analyticsHtml, /\$\d/);

  const { FinanceView } = await loadComponentWithMocks("src/views/FinanceView.jsx", {
    orders: initialOrders,
    purchases: initialPurchases,
    addToast: () => {}
  });
  const financeHtml = ReactDOMServer.renderToStaticMarkup(React.createElement(FinanceView));
  assert.match(financeHtml, /₹/);
  assert.doesNotMatch(financeHtml, /\$\d/);

  const voiceSrc = fs.readFileSync(path.join(rootDir, "src", "components", "VoiceOSModal.jsx"), "utf8");
  assert.doesNotMatch(voiceSrc, /\$\$\{totalRev/);

  const superpowersSrc = fs.readFileSync(path.join(rootDir, "src", "views", "SuperpowersView.jsx"), "utf8");
  assert.doesNotMatch(superpowersSrc, /\$[0-9]|\$\$\{/);
});

test("P1-2: Customer360View uses Northstar Streetwear fixtures without Sony WH-1000XM5 or #ROS-4819", async () => {
  const { Customer360View } = await loadComponentWithMocks("src/views/Customer360View.jsx", {
    customers: initialCustomers,
    orders: initialOrders,
    addToast: () => {}
  });
  const html = ReactDOMServer.renderToStaticMarkup(React.createElement(Customer360View));
  assert.doesNotMatch(html, /Sony WH-1000XM5|#ROS-4819|Maggi 70g/);
  assert.match(html, /NS-2026-1042/);

  const emptyHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(
      (await loadComponentWithMocks("src/views/Customer360View.jsx", {
        customers: [{ id: "c-empty", name: "No Orders Customer", phone: "+91 90000 00000", email: "n@demo.invalid", tier: "New", totalSpend: 0, totalOrders: 0 }],
        orders: initialOrders,
        addToast: () => {}
      })).Customer360View
    )
  );
  assert.match(emptyHtml, /No recorded demo orders/);
});

test("P1-3: Legacy brand references (Kapda Mafia, Shoe Mafia) removed from demo components", () => {
  const files = [
    "src/components/3DInventoryCubeCanvas.jsx",
    "src/components/OmniChannelWaterfall.jsx",
    "src/views/ChannelCenterView.jsx"
  ];
  for (const rel of files) {
    const content = fs.readFileSync(path.join(rootDir, rel), "utf8");
    assert.doesNotMatch(content, /Kapda Mafia|Shoe Mafia/i, `Legacy brand found in ${rel}`);
  }
});

test("P1-4: Unsupported live-status claims replaced with honest Demo/Simulated labels", () => {
  const nodeNet = fs.readFileSync(path.join(rootDir, "src", "components", "GlobalNodeNetworkCanvas.jsx"), "utf8");
  assert.doesNotMatch(nodeNet, /10 Nodes Connected/);

  const waterfall = fs.readFileSync(path.join(rootDir, "src", "components", "OmniChannelWaterfall.jsx"), "utf8");
  assert.doesNotMatch(waterfall, /Broadcasting Live|Live step-by-step|Live Calculation/);

  const goOnline = fs.readFileSync(path.join(rootDir, "src", "views", "GoOnlineView.jsx"), "utf8");
  assert.doesNotMatch(goOnline, /Live store URL:/);

  const mgmt = fs.readFileSync(path.join(rootDir, "src", "views", "ManagementViews.jsx"), "utf8");
  assert.doesNotMatch(mgmt, />Online</);
});

test("P1-5: Sidebar includes navigation links for /suppliers, /roles, /stores, and /billing", () => {
  const sidebarSrc = fs.readFileSync(path.join(rootDir, "src", "components", "Sidebar.jsx"), "utf8");
  for (const route of ["/suppliers", "/roles", "/stores", "/billing"]) {
    assert.match(sidebarSrc, new RegExp(`path:\\s*"${route}"`), `Missing sidebar route ${route}`);
  }
});
