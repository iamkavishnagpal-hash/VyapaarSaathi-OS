# Design System & Figma-Ready Specifications — VyapaarSaathi Website

This specification defines exact tokens, grids, breakpoints, typography, component dimensions, and interactive states for `website/`.

---

## 1. Responsive Breakpoints & 12-Column Grid

| Target Viewport | Width | Columns | Gutter | Outer Margin | Container Max Width |
|---|---|---|---|---|---|
| **Desktop** | `1440px` | `12` | `24px` | `80px` | `1280px` |
| **Laptop** | `1280px` | `12` | `24px` | `64px` | `1152px` |
| **Tablet Portrait** | `768px` | `8` | `20px` | `32px` | `704px` |
| **Mobile** | `390px` | `4` | `16px` | `20px` | `350px` |
| **Small Mobile** | `360px` | `4` | `12px` | `16px` | `328px` |

---

## 2. Typography Scale
- **Display:** `Manrope` (`600`, `700`, `800`)
- **Body & UI:** `Inter` (`400`, `500`, `600`)
- **Editorial Accent (selective quotes/callout phrases only):** `DM Serif Display` (`400`, italic/regular)
- **Numbers:** `font-variant-numeric: tabular-nums`
- **Future Hindi Support:** `Noto Sans Devanagari` fallback stack

| Token | Desktop (`1440px` / `1280px`) | Tablet (`768px`) | Mobile (`390px`) | Line Height | Tracking |
|---|---|---|---|---|---|
| `--text-hero` | `56px` (700) | `44px` (700) | `34px` (700) | `1.08` | `-0.03em` |
| `--text-h1` | `42px` (700) | `34px` (700) | `28px` (700) | `1.14` | `-0.025em` |
| `--text-h2` | `32px` (600) | `28px` (600) | `24px` (600) | `1.20` | `-0.02em` |
| `--text-h3` | `22px` (600) | `20px` (600) | `18px` (600) | `1.30` | `-0.015em` |
| `--text-lead` | `19px` (400) | `18px` (400) | `16px` (400) | `1.55` | `-0.005em` |
| `--text-body` | `16px` (400) | `16px` (400) | `15px` (400) | `1.60` | `0` |
| `--text-caption` | `13px` (500) | `13px` (500) | `12px` (500) | `1.45` | `+0.01em` |
| `--text-overline` | `11px` (600) | `11px` (600) | `11px` (600) | `1.20` | `+0.08em` (uppercase) |

---

## 3. Spacing Scale (4px Base)
`4px` (`--space-1`), `8px` (`--space-2`), `12px` (`--space-3`), `16px` (`--space-4`), `24px` (`--space-6`), `32px` (`--space-8`), `48px` (`--space-12`), `64px` (`--space-16`), `96px` (`--space-24`), `128px` (`--space-32`).
- **Section Vertical Padding:** `96px` desktop, `72px` tablet, `56px` mobile.

---

## 4. Component Dimensions & Interactive States

### Buttons
- **Primary CTA:** Height `48px` (desktop) / `48px` (mobile touch target), horizontal padding `24px`, radius `8px`.
  - Default (on light): `#171C1B` bg, `#F5F1E8` text. Hover: `#242B29`. Focus: `2px solid #8A6232` (`2px` offset). Disabled: `45%` opacity.
  - Default (on dark): `#F5F1E8` bg, `#171C1B` text. Hover: `#EBE5D8`. Focus: `2px solid #B58A55` (`2px` offset).
- **Secondary CTA:** Height `48px`, `1px solid` border (`#777D70` on light, `rgba(245,241,232,0.24)` on dark), transparent bg.

### Navigation Header
- Desktop height `72px` sticky (`rgba(245,241,232,0.92)` with `1px solid` bottom hairline); Mobile height `64px` with `44×44px` menu drawer toggle.

### Cards & Product Showcase Frames
- **Editorial Card:** Padding `28px` desktop / `20px` mobile, radius `12px`, `1px solid` subtle border, zero heavy drop shadows.
- **Browser Showcase Frame:** Top bar `36px` height, `1px solid rgba(245,241,232,0.14)`, `Interactive Demo Preview` status pill (`24px` height) in top-right.

### Form Inputs
- Height `48px`, radius `8px`, `1px solid #777D70` border, `16px` font size (prevents iOS Safari auto-zoom), visible `<label>`, inline error text (`13px`), and `48px` submit button.

---

## 5. Icon & Motion Tokens
- **Icons:** `lucide-react`, `1.5px` stroke width, `16px` inline / `20px` card header / `24px` feature index.
- **Motion Tokens (respecting `prefers-reduced-motion: reduce`):**
  - `--ease-editorial`: `cubic-bezier(0.22, 1, 0.36, 1)`
  - `--dur-micro`: `180ms` (buttons, links, focus)
  - `--dur-ui`: `320ms` (tabs, drawers, showcase switchers)
  - `--dur-editorial`: `650ms` (section reveals, storyboard transitions)
