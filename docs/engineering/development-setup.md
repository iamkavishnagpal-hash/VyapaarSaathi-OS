# Development Setup & Engineering Handbook

## 1. Prerequisites
- **Node.js**: v20+ recommended (verified on Node `v26.13.1`)
- **npm**: Included with Node (`npm.cmd` on Windows PowerShell if execution policy blocks `.ps1`)

## 2. Local Setup
```bash
npm install
npm run dev       # Starts Vite dev server on http://localhost:3000
```

## 3. Verification Commands
```bash
npm run lint      # Runs oxlint across src/
npm test          # Runs Node native test suite (tests/demoWorkflow.test.mjs)
npm run build     # Runs vite build into dist/
npm run preview   # Serves production bundle locally
```

## 4. Environment & Persistence Assumptions
- **No `.env` secrets required** for Demo Mode: all data is seeded from `src/data/initialData.js` and persisted locally in browser `localStorage` under `vs_demo_v2_*`.
- **Preferences** (`ros_lang`, `ros_role`, `ros_theme_pref`, `ros_access_mode`, `ros_reduced_motion`) are stored separately from demo records so clicking **Reset Demo Data** does not erase UI preferences.
- **Vercel Deployment**: `vercel.json` rewrites `/(.*)` to `/index.html` for React Router SPA routes. Keep root `index.html`, `package.json`, `vite.config.js`, and `src/` at the repository root.

## 5. Key Dependencies (`package.json`)
- `react` & `react-dom` (`^19.0.0`)
- `react-router-dom` (`^7.1.5`)
- `framer-motion` (`^12.4.7`)
- `lucide-react` (`^1.28.0`)
- `vite` (`^6.0.0`), `oxlint` (`^1.75.0`)
