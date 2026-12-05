# Known Issues (Phase 0 Audit)

Tracked from the read-only repository audit on `main` (`8a4e3d5`).

## P0 — Functional & Layout Defects
1. **`ManagementViews.jsx` route prop mismatch**: `src/views/ManagementViews.jsx:6` destructures `activeView` from `useRetail()` (undefined) instead of `{ view }` passed by `src/App.jsx` (`/suppliers`, `/roles`, `/stores`).
2. **`ManagementViews.jsx` field mismatch**: `src/views/ManagementViews.jsx:41` reads `c.totalSpent.toFixed(2)` instead of `c.totalSpend` defined in `src/data/initialData.js`.
3. **`.col-2` mobile/tablet grid collapse**: `src/index.css` omits `.col-2` from `@media (max-width: 1024px)`, causing 2-column summary cards in `InventoryView.jsx` and `AICenterView.jsx` to stay narrow on small screens.

## P1 — Credibility, Currency & Mobile Navigation
4. **Currency & brand inconsistency in secondary views**: `SalesView.jsx`, `AnalyticsView.jsx`, `FinanceView.jsx`, `ReturnsView.jsx`, and `Customer360View.jsx` still format amounts in `$` USD instead of `₹` INR; `3DInventoryCubeCanvas.jsx`, `OmniChannelWaterfall.jsx`, and `ChannelCenterView.jsx` still contain leftover `"Kapda Mafia"` / `"Shoe Mafia"` strings.
5. **Unsupported Live / Connected labels**: `GlobalNodeNetworkCanvas.jsx:162` (`"10 Nodes Connected"`), `OmniChannelWaterfall.jsx:10,21,24` (`"Broadcasting Live"`, `"Live Calculation"`), `GoOnlineView.jsx:39,172` (`"● Connected"`), and `ManagementViews.jsx:118` (`"Online"`).
6. **Mobile navigation overflow**: `Navbar.jsx` has a fixed `width: "360px"` search bar; `Sidebar.jsx` lacks a mobile drawer toggle below `768px` and omits `/suppliers`, `/roles`, `/stores`, `/billing`.

## P2 — Hygiene & Coverage
7. **`oxlint` warnings**: `137` unused-import/variable warnings across legacy views and modals (`0` errors).
8. **Browser E2E tests**: Only Node unit tests (`tests/demoWorkflow.test.mjs`) exist; headless browser tests for navigation, order/PO flows, and mobile viewports are not yet implemented.
