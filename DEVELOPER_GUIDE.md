# Developer guide

## Choose the right entry point

| What you want to inspect | Where to start |
| --- | --- |
| Retail application with synthetic state | Root [package manifest](package.json), [app entry](src/App.jsx) and [retail context](src/context/RetailContext.jsx) |
| Separate editable marketing site | [Website manifest](website/package.json) and [website source](website/src/) |
| Exact static layout shared for review | [Reviewed website package](VyapaarSaathi-reviewed-website.zip); its source and behavior are not identical to the editable React website |
| Current behavior vs. the planned platform | [Feature evidence](FEATURE_STATUS.md) and [architecture](SYSTEM_ARCHITECTURE.md) |

## Run the app locally

Use a supported Node.js version; the recorded baseline used Node 24. From the repo root:

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite and go to `/dashboard`. Use the demo records, not real customers. Useful demo routes: `/dashboard` for overview, `/sales` for point of sale, `/inventory` for stock, `/orders` for order records, and `/purchases` for purchase drafts. `/billing` is a settings view, not the POS. Start the repository website separately:

```bash
cd website
npm install
npm run dev
```

The website did not have a tracked lockfile at the audited baseline. Its development checkout is not a rebuild of the verified public marketing deployment.

## Review a change

- Run `npm test` and `npm run build` for each affected package. See [baseline and known exceptions](TEST_STRATEGY.md); do not hide a failing test behind a bundle build.
- For data changes, show what was recorded, where the value was calculated and a way to reproduce the result with synthetic data.
- For UI changes, check 320px narrow screens and desktop, keyboard/focus behavior and reduced motion.
- See [contributing](CONTRIBUTING.md) and [repository migration](REPOSITORY_LAYOUT.md) before moving files. Treat deploy and production data changes as separate reviews.
