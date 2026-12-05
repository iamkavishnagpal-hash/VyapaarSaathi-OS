import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

test("Phase 4B-1: index.css defines mobile drawer and stacked ActionCenter rules at <=640px", () => {
  const css = fs.readFileSync(path.join(rootDir, "src", "index.css"), "utf8");
  assert.match(css, /\.sidebar-shell\s*\{[\s\S]*transform:\s*translateX\(-100%\)/);
  assert.match(css, /\.sidebar-shell\.sidebar-mobile-open\s*\{[\s\S]*transform:\s*translateX\(0\)/);
  assert.match(css, /\.action-center-row\s*\{[\s\S]*flex-direction:\s*column/);
  assert.match(css, /\.action-center-btn\s*\{[\s\S]*width:\s*100%/);
});

test("Phase 4B-2: Navbar exposes accessible mobile menu toggle and fluid search trigger", () => {
  const navbar = fs.readFileSync(path.join(rootDir, "src", "components", "Navbar.jsx"), "utf8");
  assert.match(navbar, /aria-label="Open navigation menu"/);
  assert.match(navbar, /className="navbar-search-trigger"/);
  assert.doesNotMatch(navbar, /width:\s*"360px"/);
});

test("Phase 4B-3: App.jsx wires mobile drawer backdrop and Escape key dismissal", () => {
  const app = fs.readFileSync(path.join(rootDir, "src", "App.jsx"), "utf8");
  assert.match(app, /isMobileNavOpen/);
  assert.match(app, /e\.key === "Escape"/);
  assert.match(app, /sidebar-backdrop/);
});

test("Phase 4B-4: ActionCenter uses responsive action-center-row and action-center-btn classes", () => {
  const ac = fs.readFileSync(path.join(rootDir, "src", "components", "ActionCenter.jsx"), "utf8");
  assert.match(ac, /className="action-center-row"/);
  assert.match(ac, /action-center-btn/);
});
