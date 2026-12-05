# 3D & Motion Specification — VyapaarSaathi Website

**Stack:** `Three.js` + `@react-three/fiber` (lazy-loaded via `React.lazy` + `Suspense`), `Framer Motion` (UI transitions), `GSAP ScrollTrigger` (optional scroll choreography, or Framer `useScroll` to avoid extra bundle weight).

---

## 1. Global Performance & Accessibility Constraints
- **Zero FCP Blocking:** Hero text, CTAs, and primary product frame render immediately; 3D canvas mounts asynchronously after hydration.
- **Asset Budget:** `< 150 KB` compressed geometry/procedural meshes (no multi-MB unoptimized GLBs).
- **Reduced Motion & Mobile Fallback:** When `prefers-reduced-motion: reduce` is active OR on low-power/small mobile (`<= 640px` if WebGL unavailable), render crisp architectural SVG/CSS composition with zero frame-loop overhead.

---

## 2. Four Recommended Scenes

### Scene A — Hero Business Ecosystem (Section 1)
- **Objective:** Visually communicate a calm, structured operational core connecting modular business domains.
- **Composition:** Architectural isometric plinth in Obsidian slate with 6 subtle Brass/Porcelain orbital nodes representing core modules, gently rotating around a central ledger cube.
- **Camera Movement:** Subtle pointer-parallax (`±4°` yaw, `±2°` pitch), damped `lerp(0.06)`.
- **Materials & Lighting:** Matte obsidian (`roughness: 0.78`), brushed brass (`#B58A55`, `metalness: 0.65, roughness: 0.35`), soft warm key light + cool rim light. Zero bloom/neon.
- **Mobile Fallback:** Static high-DPI architectural SVG diagram + product preview frame.

### Scene B — Fragmented-to-Connected Transformation (Section 4)
- **Objective:** Show scattered operational cards/ledgers aligning into one unified grid.
- **Animation:** Scroll-driven interpolation (`0% → 100%` section progress) aligning 5 offset planes into a single coplanar workspace grid.
- **Interaction:** Hovering any aligned plane highlights the corresponding capability label (`Ledger`, `Stock`, `Orders`, `Approvals`, `AI`).
- **Mobile Fallback:** Clean 4-step vertical progression with Framer Motion `opacity`/`y` transitions (`320ms`).

### Scene C — Industry Environments (Section 7 / `/solutions`)
- **Objective:** Show one shared base plinth supporting 6 distinct miniature workflow geometries (Retail shelf, QSR kitchen pass, Distribution pallet, Manufacturing gear, Service timeline, EPC site truss).
- **Interaction:** Clicking an industry tab smoothly morphs/swaps the top module while the Obsidian base plinth remains constant — reinforcing *"One shared core, modular industry packs"*.
- **Mobile Fallback:** Tabbed capability card with crisp `lucide-react` architectural icon.

### Scene D — Saathi Voice & Approval Workflow (Section 6)
- **Objective:** Visualize voice/text request → structured interpretation → human `R3` approval gate (never depicting a glowing AI brain or robot).
- **Animation:** Harmonic acoustic waveform bars (`tabular` rhythm) resolving into a crisp structured draft card with a `Confirm Approval` state indicator.
- **Mobile Fallback:** Step-by-step animated storyboard card (`Ask → Cite → Draft → Approve`).
