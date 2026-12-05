# Honest FAQ

### Is this connected to a live ERP or database today?
No. The current application in `src/` is a React 19 + Vite 6 front-end prototype persisted in browser `localStorage` (`vs_demo_v2_*`). Frappe/ERPNext, Medusa v2, Puck, and ComfyUI are documented architectural targets (`PLANNED`).

### Are the AI responses in Saathi Co-pilot powered by a live LLM?
No. `src/ai/SaathiAgentRouter.js` is a deterministic, keyword-based router (`DEMO_SCRIPTED`) that queries the local demo state, cites exact demo record IDs, and proposes next actions.

### Can AI approve payments or send supplier Purchase Orders automatically?
No — by design. Under the `R0–R4` policy (`docs/architecture/approval-and-policy-engine.md`), supplier POs (`R3`) require explicit human approval, and financial/legal releases (`R4`) require maker-checker dual control and re-authentication. In Demo Mode, approved POs stay queued locally (`NOT_SENT_DEMO_ONLY`).

### Why demonstrate Retail first if Engineering/EPC is the planned backend pilot wedge?
The existing `VyapaarSaathi-OS` codebase already had 24+ retail/omnichannel React views, so demonstrating Retail first gives a truthful, clickable walkthrough without fabricating unbuilt EPC screens.

### Why are some views still showing `$` or older store names?
Those are known P1 cleanup items documented in [../engineering/known-issues.md](../engineering/known-issues.md) and scheduled for Phase 2 on `feature/repository-readiness`.
