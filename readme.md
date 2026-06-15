# Colaberry Design System

A complete brand + design system for **Colaberry — the School of Data Science & Analytics**:
brand foundations, **201 design tokens** (light + dark), **20 accessible React components**, logo &
asset exports, an interactive landing page, and a living documentation site.

**License:** MIT · **Status:** v1.0 · **Hosting:** any static host (GitHub Pages ready)

### 🚀 Quick start

```bash
npm start          # serve locally → http://localhost:3000  (or: npx serve .)
```

- **`index.html`** — the landing page (start here).
- **`design-system.html`** — the living docs: tokens, live components, accessibility audit, logo rules, hand-off & prompting guides.

### Use it in a project

```html
<link rel="stylesheet" href="styles.css">      <!-- tokens + fonts -->
<script src="_ds_bundle.js"></script>           <!-- 20 components on window.ColaberryDesignSystem_098454 -->
```

Reference **semantic tokens** (`var(--brand-accent)`, `var(--surface-page)`, `var(--text-strong)`),
and set `data-theme="dark"` on `<html>` for dark mode. Full steps: [`IMPLEMENTATION.md`](IMPLEMENTATION.md).

### Deploy

Push to GitHub and enable Pages (a workflow is included) — see [`DEPLOY.md`](DEPLOY.md).
Works equally on Netlify, Vercel, or Cloudflare Pages with **no build step**.

### Docs in this repo

| File | What |
|---|---|
| [`BRAND.md`](BRAND.md) | Brand rules, voice, color, type, motion, accessibility, prompting |
| [`IMPLEMENTATION.md`](IMPLEMENTATION.md) | Developer install guide (HTML, React/Vite/Next) |
| [`DEPLOY.md`](DEPLOY.md) | Push & host (GitHub Pages, Netlify, Vercel) |
| [`SKILL.md`](SKILL.md) | Agent-Skill wrapper for Claude / Claude Code |

---

This project is also consumed by an automated compiler: link `styles.css` for tokens + fonts,
and load `_ds_bundle.js` for the React components.

> **Open `design-system.html`** for the living style guide (logo, theme, color, type,
> spacing, components, accessibility audit, logo rules, assets, hand-off checklist).

---

## 1 · Company context

Colaberry is a Texas Workforce Commission–approved bootcamp founded in **2012** (originally to
help **veterans** move into tech). It runs intensive, project-based programs in **Data Analytics**
and **Data Science**, online and on campus in **Plano, TX** and **Boston, MA**. The brand is built
on **inclusivity, tenacity, and career transformation** — it has helped 5,000+ people change careers,
serving learners in 49 countries.

**Products represented in this system**
- **Marketing website** (`training.colaberry.com` / `colaberry.com`) — the surface recreated as a UI kit here.
- Adjacent surfaces (LMS, community/events) are out of scope for v1 but share these foundations.

### Sources used to build this system
- `uploads/Colaberry School Style Guide 1.png` — the official one-page style guide (logos, primary/secondary colors, Roboto type scale). **Primary source of truth.**
- `uploads/logo_colaberry_main.png` — full horizontal logo (raster).
- `uploads/Clip path group.png` — the isolated cherry mark (raster).
- Public site copy from `training.colaberry.com` and `colaberry.com` (voice & messaging reference).

> The provided logos were **raster PNGs**. The mark has been **rebuilt as crisp vector SVG**
> (`assets/logo/`) so it scales to any size and exports cleanly. See **Caveats** at the bottom.

---

## 2 · Content fundamentals (voice & tone)

Colaberry's voice is **warm, encouraging, and human** — a mentor who believes in you, balanced
with the **credibility** of real career outcomes. The system's product/web copy is **emoji-free**
(per brand decision); emoji appear only on social channels and are *not* part of this system.

| Trait | How it shows up |
|---|---|
| **Person** | Speaks to **"you"**, about **"we"** / **"our community"**. Inclusive and direct. |
| **Tone** | Aspirational but grounded — "Future-proof your career," not hype. Mentions tenacity, support, real people. |
| **Casing** | Sentence case for almost everything (headings, buttons). Title Case only for proper program names ("Data Analytics Bootcamp"). |
| **Numbers** | Lead with concrete proof: *5,000+ careers changed*, *since 2012*, *49 countries*, *12 weeks to job-ready*. |
| **CTAs** | Action-first and friendly: **"Apply now"**, **"Enroll today"**, **"Book a call"**, **"Download catalog"**. |
| **Inclusivity** | Always reinforce "no degree / no tests required," scholarships, veterans support. |

**Voice examples (real brand language):**
- "Future-proof your career and thrive in the era of AI."
- "Built on principles of inclusivity and empathy."
- "We build amazing, local, diverse, and job-ready talent."
- "Colaberry is a seed. You decide how far it grows." (student testimonial energy)

**Avoid:** jargon-heavy or cold corporate tone, exclamation-stacking in product copy, emoji in product/web UI.

---

## 3 · Visual foundations

The look is **friendly, rounded, and confident** — fruit-fresh, not techy-dark.

- **Color.** Three brand hues over a clean neutral ramp:
  **Cherry Red `#FB2832`** (primary / accent — the constant), **Leaf Green `#77BB4A`** (growth / secondary),
  **Berry Blue `#367895`** (trust / links / the wordmark). Neutrals run white → `#D8D8D8` → `#4A4A4A` → black.
  Cherry and leaf are **accent / large-text** colors — body text uses red-600+, green-700+, or dark-on-tint (see the Accessibility audit).
- **Type.** **Roboto** for display + body (Bold headings, Regular body), **Roboto Mono** for code & data figures,
  **Quicksand** reserved for the *olaberry* logotype only. Scale anchors to the style guide: H1 48 / H2 36 / H3 28 / body 18.
- **Shape language.** **Rounded and soft** to echo the round cherries: pill buttons & badges, 12–32px card radii,
  4px spacing grid.
- **Backgrounds.** Mostly **white / very light neutral**. Accent moments use **solid cherry-red bands** or
  subtle hue tints (`--surface-*-subtle`). No heavy gradients except the brand-owned green→blue **wordmark gradient**
  and gentle hero/photo gradient placeholders. No textures or patterns.
- **Imagery.** Warm, real photography of students/instructors collaborating (placeholders in the UI kit are
  labeled gradient blocks — swap in real photos). Imagery should feel bright and human, not stocky or cold.
- **Elevation.** Soft, low-spread neutral shadows (`--shadow-sm…xl`). Primary CTAs and featured cards may use the
  **cherry-tinted lift** (`--shadow-brand`).
- **Borders / cards.** 1px subtle neutral borders; cards are rounded (`--radius-xl`) with a soft shadow, optional
  colored **top accent** (red/green/blue). Avoid the "rounded card + single colored left-border" trope.
- **Motion.** Gentle and quick — `--ease-out` (220ms) for most, a subtle `--ease-spring` for checkmarks/affirmations.
  No infinite/decorative loops.
- **States.** Hover = darker fill (red-500→600) or a soft sunken background for ghost/outline; **press** = one step darker + 1px nudge down.
  Focus = a 3px berry-blue focus ring (`--focus-ring`).
- **Transparency / blur.** Used sparingly — the sticky site header uses a translucent blur; photo tags use a small dark blur chip.

---

## 4 · Iconography

Colaberry has **no proprietary icon set** in the provided materials. The system standardizes on
**[Lucide](https://lucide.dev)** (ISC license) — a friendly, open-source **2px-stroke** line set whose
rounded joints match the brand's soft shape language.

- **Where:** the living style-guide page and the marketing UI kit load Lucide from CDN
  (`unpkg.com/lucide`). In React, icons render through a small **React-safe wrapper** (`I` in
  `ui_kits/marketing-website/parts.jsx`) so Lucide's DOM swap never fights React reconciliation.
- **Style:** line (not filled), `stroke-width: 2`, sized in `em` and colored via `currentColor`.
- **Emoji:** **not used** anywhere in this system.
- **The one custom mark** is the **cherry logo** (`assets/logo/`), hand-rebuilt as vector — never redraw it;
  always reference the SVG files.

> **Substitution flag:** Lucide is a *substitution* for an absent brand icon set. If Colaberry adopts a
> bespoke icon library, swap the CDN link and update this section.

---

## 5 · Index / manifest

**Root**
- `index.html` — the landing page (GSAP + Three.js showcase; start here for a tour).
- `styles.css` — global entry point (only `@import`s). Link this.
- `design-system.html` — the living style guide (start here).
- `readme.md` — this file. · `BRAND.md` — brand guide. · `IMPLEMENTATION.md` — developer install/implementation guide. · `SKILL.md` — Agent-Skill wrapper.

**`tokens/`** — `colors.css`, `typography.css`, `spacing.css`, `fonts.css`, `base.css`

**`assets/logo/`** — `colaberry-mark.png` (+`-white`,`-black`), `colaberry-horizontal.png` (+`-white`,`-black`),
`colaberry-app-icon.png`, and **`export/`**: `favicon.ico` (16/32/48), `favicon-16/32/48.png`,
`apple-icon-180.png`, `icon-192.png`, `icon-512.png`, `square-400/600.png`, `og-1200x630.png`, `github-1280x640.png`.
The color mark & lockup are the brand's **original artwork** (transparent PNG); the mono variants are
silhouettes traced from that art.

**`components/core/`** — 20 React primitives (`.jsx` + `.d.ts` + card HTML), used via
`window.ColaberryDesignSystem_098454`:
**Button, Badge, Card, Input, Textarea, Checkbox, Switch, Avatar, Accordion, Breadcrumb, Pagination,
Tooltip, Popover, Progress, Skeleton, Toast, Table, Dialog, Drawer, Carousel.**
All are token-driven and animated per the Motion guidelines (ease-out, brand durations, reduced-motion safe).

**`guidelines/cards/`** — foundation specimen cards for the Design System tab (Colors, Type, Spacing, Brand).

**`ui_kits/marketing-website/`** — interactive recreation of the marketing site:
`index.html` (Home · Program · Enroll click-through), `parts.jsx`, `home.jsx`, `program-enroll.jsx`, `site.css`, `README.md`.

---

## Caveats / things to confirm
- **Fonts are loaded from Google Fonts CDN**, not self-hosted. Roboto & Roboto Mono are Apache-2.0; Quicksand is OFL-1.1
  (`assets/fonts/LICENSES.md`). For a fully offline/self-hosted bundle, drop the `.woff2` files into `assets/fonts/`
  and replace the `@import` in `tokens/fonts.css` with local `@font-face` rules. **I can do this if you upload the binaries.**
- **The logo is the brand's original artwork** (the transparent PNGs you provided), used directly for the color
  mark & lockup; mono white/black variants are silhouettes traced from it. If you have a true **vector** (AI/SVG)
  of the mark, share it and I'll swap in the scalable version.
- **Quicksand** is my closest open-source match to the custom *olaberry* logotype. Confirm or provide the real logotype font.
- UI-kit imagery uses **labeled gradient placeholders** — provide real student/instructor photos to finalize.
#   c o l a b e r r y - d e s i g n - s y s t e m  
 