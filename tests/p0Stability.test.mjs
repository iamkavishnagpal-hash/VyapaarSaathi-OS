import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import esbuild from "esbuild";
import React from "react";
import ReactDOMServer from "react-dom/server";
import { initialCustomers, initialStores } from "../src/data/initialData.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const requireFromTest = createRequire(import.meta.url);

const loadManagementViewsWithContext = async (mockContextValue) => {
  const entryPath = path.join(rootDir, "src", "views", "ManagementViews.jsx");
  const contextPath = path.join(rootDir, "src", "context", "RetailContext.jsx");

  globalThis.__TEST_RETAIL_CONTEXT__ = mockContextValue;

  const result = await esbuild.build({
    entryPoints: [entryPath],
    bundle: true,
    write: false,
    format: "cjs",
    platform: "node",
    jsx: "automatic",
    external: ["react", "react-dom", "lucide-react"],
    plugins: [
      {
        name: "mock-retail-context",
        setup(build) {
          build.onResolve({ filter: /RetailContext/ }, () => ({
            path: contextPath,
            namespace: "mock-retail-ctx"
          }));
          build.onLoad({ filter: /.*/, namespace: "mock-retail-ctx" }, () => ({
            contents: "export const useRetail = () => globalThis.__TEST_RETAIL_CONTEXT__;",
            loader: "js"
          }));
        }
      }
    ]
  });

  const mod = { exports: {} };
  const fn = new Function("require", "module", "exports", result.outputFiles[0].text);
  fn(requireFromTest, mod, mod.exports);
  return mod.exports.ManagementViews;
};

test("P0-1: ManagementViews renders suppliers, stores, and roles from view prop", async () => {
  const ManagementViews = await loadManagementViewsWithContext({
    customers: initialCustomers,
    stores: initialStores,
    role: "Store Owner",
    addToast: () => {}
  });

  const suppliersHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(ManagementViews, { view: "suppliers" })
  );
  assert.match(suppliersHtml, /Suppliers &amp; Vendor Management/);

  const storesHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(ManagementViews, { view: "stores" })
  );
  assert.match(storesHtml, /Store Locations &amp; Registers/);

  const rolesHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(ManagementViews, { view: "roles" })
  );
  assert.match(rolesHtml, /Users &amp; Role Access Control \(RBAC\)/);
});

test("P0-2: ManagementViews customer ledger uses canonical totalSpend with INR formatting and safe fallbacks", async () => {
  const customersWithEdgeCases = [
    ...initialCustomers,
    { id: "cust-missing", name: "Missing Spend", phone: "+91 90000 00001", email: "m@demo.invalid", tier: "New" },
    { id: "cust-bad", name: "Invalid Spend", phone: "+91 90000 00002", email: "b@demo.invalid", tier: "New", totalSpend: "not-a-number" }
  ];

  const ManagementViews = await loadManagementViewsWithContext({
    customers: customersWithEdgeCases,
    stores: initialStores,
    role: "Store Owner",
    addToast: () => {}
  });

  const html = ReactDOMServer.renderToStaticMarkup(
    React.createElement(ManagementViews, { view: "customers" })
  );

  assert.match(html, /Customer Ledger &amp; VIP Tiers/);
  assert.match(html, /₹14,995\.00/);
  assert.match(html, /₹0\.00/);
  assert.doesNotMatch(html, /\$14,995/);
});

test("P0-3: index.css handles .col-2 in tablet (<=1024px) and mobile (<=640px) breakpoints", () => {
  const css = fs.readFileSync(path.join(rootDir, "src", "index.css"), "utf8");

  const tabletMatch = css.match(/@media\s*\(\s*max-width:\s*1024px\s*\)\s*\{([\s\S]*?)\n\}/);
  assert.ok(tabletMatch, "Expected @media (max-width: 1024px) block in src/index.css");
  assert.match(tabletMatch[1], /\.col-2\b/, "Expected .col-2 to be handled inside @media (max-width: 1024px)");

  const mobileMatch = css.match(/@media\s*\(\s*max-width:\s*640px\s*\)\s*\{([\s\S]*?)\n\}/);
  assert.ok(mobileMatch, "Expected @media (max-width: 640px) block in src/index.css");
  assert.match(mobileMatch[1], /\.col-2[\s\S]*grid-column:\s*span\s+12/, "Expected .col-2 to span 12 columns on mobile (<=640px)");
});
