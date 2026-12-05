import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  PUBLIC_CONTACT_EMAIL,
  SCREENSHOT_PREVIEWS,
  PLATFORM_FEATURES,
  INDUSTRY_PACKS
} from "../src/data/siteContent.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const websiteRoot = path.resolve(__dirname, "..");

test("all 7 genuine Playwright screenshots exist in website/public/screenshots", () => {
  assert.equal(SCREENSHOT_PREVIEWS.length, 7);
  for (const item of SCREENSHOT_PREVIEWS) {
    const filePath = path.join(websiteRoot, "public", item.src.replace(/^\//, ""));
    assert.ok(fs.existsSync(filePath), `Missing screenshot asset: ${filePath}`);
  }
});

test("contact email remains configurable and unset until verified", () => {
  assert.equal(PUBLIC_CONTACT_EMAIL, "");
});

test("every feature and industry pack uses only canonical status labels", () => {
  const allowed = new Set(["IMPLEMENTED", "DEMO", "PARTIAL", "PLANNED"]);
  for (const f of PLATFORM_FEATURES) {
    assert.ok(allowed.has(f.status), `Invalid feature status: ${f.status}`);
  }
  for (const p of INDUSTRY_PACKS) {
    assert.ok(allowed.has(p.status), `Invalid pack status: ${p.status}`);
  }
});

test("LeadForm does not store PII in localStorage", () => {
  const leadFormSrc = fs.readFileSync(path.join(websiteRoot, "src", "components", "LeadForm.jsx"), "utf8");
  assert.doesNotMatch(leadFormSrc, /localStorage\.setItem|sessionStorage\.setItem/);
});
