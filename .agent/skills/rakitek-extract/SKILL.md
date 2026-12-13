---
name: rakitek-extract
description: >-
  Extract website styling presets, UI components, and landing-page sections from
  any REA / Next.js project into the Rakitek registry so they immediately appear
  in the Rakitek visual showcase website and rakitek-mcp server.
---

# Rakitek Extract Workflow (REA → Registry → Website + MCP)

Use this skill whenever the user says things like:
- *"Ini hasil REA di `<folder>`, tolong extract masukin ke rakitek"*
- *"Ambil style & komponen dari `<proyek>` ke rakitek"*

## Target Repository
- Default Rakitek root: `C:\Users\Fafnir\Documents\rea-web\rakitek`

## Copy-First Rule (mandatory, read before anything else)
Extraction means **copying the REA source code as is**, not rewriting it from scratch. Rewrites drift in timing, easing and effect details even when the algorithm looks the same.
- Copy each component's source modules (engine, effects, component files) and its CSS rules verbatim into the component folder, cut along the source's own module boundaries. A global orchestrator (one `app.ts` driving every scene) goes into a template or page, not into forced sections.
- Allowed edits only: asset paths (brand photos/video/audio -> Unsplash or neutral assets via props), brand text (copy, client names, logos -> props with neutral defaults), colours (hex -> `var(--rk-*)` with the token value equal to the original), `font-family` -> `--rk-font-*`, scoping (`document`/global listeners -> the component root), `../` imports -> copied local helpers, and deleting analytics/brand-only code. Never change durations, easing, delays, animation order, sizes or effect algorithms, and never reformat copied code.
- `component.tsx` is a thin wrapper: props, markup, then mount the copied engine on the root in `useEffect` and clean it up on unmount.
- Markup is source code too: copy the source's React components (`src/components/...`) and markup builders (e.g. `menu-markup.ts`) into the component folder and only move brand text, media and data constants to props (`Back` -> `{labels.back}`, `PROJECTS.map` -> `projects.map`); the parity lint accepts those edits in `.tsx` copies. An own `component.tsx` keeps at most 40 lines of its own code besides imports, types and the props signature (`rakitek/thin-wrapper`), and any file named like a source file must be a declared copy (`rakitek/copy-same-name`).
- Copied CSS still follows the token rules: every colour literal (hex, rgb) becomes `var(--rk-*)` (add a style token with the exact value when no standard token fits), every font family in `font-family`, `font:` shorthands, custom properties and canvas `ctx.font` becomes `var(--rk-font-*)` (lint `rakitek/no-source-font-name` rejects commercial names from `originalFonts`), and the CSS is scoped to the component root (`@scope ([data-<component>-root])` or similar), never to one style (`rakitek/style-agnostic-css` rejects `[data-rk-style=...]`), so the component works under every style.
- List every copy in `meta.json` `copiedFrom: [{ "file": "<path in component folder>", "source": "<path relative to sourceRef>" }]`. Lint `rakitek/source-parity` compares each copy with its source (>= 85% identical lines after normalising the allowed edits, no new or changed numbers, >= 50% of the folder's code from copies). Ids in `scripts/source-parity-legacy.json` are pre-rule rewrites; remove an id from that list when you re-extract it.
- Fonts: copy the source's font files to the git-ignored `apps/web/public/local-fonts/<style-id>/` with a `fonts.css` (`@font-face` + `:root [data-rk-style="<style-id>"] { --rk-font-*: "Original", <substitute>; }`) and measure extracts with `?rkFonts=original`, so fidelity compares identical fonts. Commercial fonts are never committed or deployed: `tokens.css` uses the closest free substitute and the style `meta.json` records `originalFonts`.

## Step-by-Step Extraction Procedure

### 0. Atomic Audit (Before Writing Any Component)
Read the source project's `package.json`, `globals.css` / theme CSS, `src/app/page.tsx`, and all component folders. Produce a concrete **Atomic Classification Map** before coding:
- **Website Style DNA** (`registry/styles/<style-id>/`): surface/bg/fg/accent palette copied from the source CSS values, display + body + mono font pairing (original fonts in `local-fonts/` for measurement, open Google Fonts substitutes in `tokens.css`, see Copy-First Rule), border radii, easing curve, overall vibe.
- **Atoms** (`registry/ui/<id>/`, `level: "atom"`): indivisible primitives (`button`, `badge`, `ticker`, `icon-button`).
- **Molecules** (`registry/ui/<id>/`, `level: "molecule"`): small cohesive units combining 2-3 atoms (`input` + submit, `card`, `slider-controls`, `search-bar`).
- **Organisms** (`registry/sections/<id>/`, or `registry/ui/<id>/` for standalone `drawer`/`modal`, `level: "organism"`): complete functional blocks or page sections (`navbar`, `hero`, `quiz`, `showcase`, `faq`, `pricing`, `footer`).
- **Template** (`registry/templates/<id>/`, `level: "template"`, optional): extract only when the source site has a page-level layout shell rule (e.g. `calc(100% - 90px)` rail column, sticky sidebar layout) that does not belong inside individual sections.
- **Page** (`registry/pages/<id>/`, `level: "page"`, optional): neutral composed demo page verified via the 2-step protocol (Step 1: `0 FAIL` assembly check with original copy against the full live homepage; Step 2: swap to neutral sample data and visually confirm zero overlap, clipping, or horizontal overflow).

**Composition & Ordering Rules:**
- Extract **bottom-up**: Style -> Atoms -> Molecules -> Organisms -> (optional) Template & Page.
- Only populate `composes` (`["<folder>/<id>", ...]`) when the component truly imports another registry item via `@registry/<folder>/<id>/component`. A component may only import components with the **same or lower `level`**.
- Never force a section to import a shared atom if the source site styles that sub-element differently (e.g. pinned CTA, custom blend mode) in a way that could break 1:1 `0 FAIL` fidelity; keep `composes: []` in that case.
- Keep component-private helper files in the same folder and import them via `./` (never `../`).

### 1. Extract Website Style (Optional if new style)
Create `registry/styles/<style-id>/`:
- `meta.json` — valid against `StyleMetaSchema` (`id`, `name`, `vibe`, `description`, `sourceRef`, `fonts` with `googleFontsUrl`, `originalFonts`, `palettePreview`, `tags`).
- `tokens.css` — scoped under `[data-rk-style="<style-id>"]` defining all required `--rk-*` variables:
  `--rk-bg`, `--rk-surface`, `--rk-surface-elevated`, `--rk-fg`, `--rk-fg-muted`, `--rk-accent`, `--rk-accent-fg`, `--rk-highlight`, `--rk-border`, `--rk-border-strong`, `--rk-font-display`, `--rk-font-body`, `--rk-font-mono`, `--rk-display-transform`, `--rk-display-tracking`, `--rk-radius-sm`, `--rk-radius-md`, `--rk-radius-lg`, `--rk-radius-pill`, `--rk-shadow`, `--rk-ease`.

### 2. Extract High-Fidelity, White-Label UI Components & Sections
For each extracted component, create `registry/ui/<id>/`, `registry/sections/<id>/`, `registry/templates/<id>/`, or `registry/pages/<id>/` containing:
1. `meta.json` — valid against `ComponentMetaSchema` (`id` MUST match folder name, `kind`: `"ui"` or `"section"`, `level`: `"atom" | "molecule" | "organism"`, `composes`: array of `"<folder>/<id>"` matching actual `@registry/<folder>/<id>/component` imports or `[]`, `styling`: `"css-modules"` | `"tailwind"` | `"hybrid"`, `dependencies`: original motion/interaction libraries such as `["gsap"]`, `["swiper", "gsap"]`, `["motion"]`, `["three"]`, `["matter-js"]`; sections also need `roles`: what the section communicates on any site, from `navigation | hero | offerings | about | process | story | stats | proof | engagement | signup | contact | footer | cart`, e.g. a coffee product rail is `["offerings"]` so `plan_page` can offer it for a company's services). A component may only import components with the same or lower `level`, and local helpers must stay in the same folder via `./`.
2. `styles.module.css` — the source CSS rules for this component **copied verbatim** (same order, same values), replacing ONLY hex colors and proprietary font names with `var(--rk-*)` tokens. Listed in `copiedFrom`.
3. `component.tsx` — MUST follow the Rakitek Styling-Agnostic Contract:
   - **Preserve native mechanics:** Keep real animation/interaction engines (`gsap`, `swiper`, `three`, `matter-js`, etc.) when present in the source website; never dumb down complex motion into static placeholders.
   - **Zero brand leftovers:** No original brand names, copyrighted copy, private CDN URLs, or obfuscated/Webflow CSS classes. Expose clean optional media props (`backgroundImage`, `imageSrc`, `galleryImages`) with graceful token-styled fallbacks.
   - **Token-only styling:** CSS Modules (`styles.module.css`), Tailwind, or Hybrid — all colors, fonts, radii, and easing MUST reference `var(--rk-*)` CSS variables (zero hardcoded hex literals in both `.tsx` and `.module.css`).
   - **Readable & AI-editable:** Clean TypeScript props interface with sensible defaults. New wrapper files stay `<= 250` lines; files listed in `copiedFrom` keep the source's size.
   - **No scroll conflicts:** Never instantiate `Lenis` inside a component.
   - **Reusable outside the source site** (users adapt sections only through props, so every gap here becomes a dead end for them). Defaults must reproduce the original 1:1:
     - `id?: string` on the root element, so navigation can link to the section.
     - Every visible or aria text is a prop (labels, "of", "Search", "Menu", empty states), not a literal in JSX.
     - Domain-specific parts get a hide flag (`showCart`, `showSearch`, `showNewsletter`, ...), so a company site can drop a shop's cart or a travel site's trip search.
     - Prices go through `formatPrice?: (value: number) => string`; never bake in `$` or `toFixed(2)` (lint `rakitek/no-hardcoded-currency`).
     - Never `preventDefault()` a link unless the caller passed a click handler; `#anchor` links must work by default.
4. `preview.tsx` — Default export rendering realistic white-label demo data so it immediately renders live in `apps/web`. It doubles as the `example.tsx` that `get_component` sends to users, so pass every prop explicitly (not a bare `<Component />`): it is the only place users see the prop shapes.

### 3. Measure 1:1 Browser Fidelity, Auto-Sync, Lint & Verify
Follow [docs/workflow-ekstrak-1to1.md](../../../docs/workflow-ekstrak-1to1.md) strictly for every extracted component:
1. Measure the live original website (`1920x980` and `1024x768`, plus `375x812` if responsive) using `scripts/fidelity/measure.js` (via `npm run fidelity:sink` or `npm run fidelity:capture -- <job.json>`) and save JSON + screenshots under `fidelity/<id>/`.
2. Build & restart the showcase server, then measure `/preview/<kind>/<id>?rkFonts=original` with the exact same labels and viewports.
3. Run `npm run fidelity -- fidelity/<id>/original-1920.json fidelity/<id>/extract-1920.json` and `1024` until `0 FAIL`, and document every intentional WARN + side-by-side screenshots in `fidelity/<id>/REPORT.md`.
4. Run the single gate inside `C:\Users\Fafnir\Documents\rea-web\rakitek` until it exits 0:
```bash
npm run verify
```
`verify` runs sync, lint (incl. `rakitek/fidelity-evidence`), lint-rule tests, MCP tests, `fidelity:all` (re-compares **every** saved pair, not just the new one), and both builds. Never loosen tolerances or edit measurement JSON to pass; if the measuring tool changes, re-measure every component.

### 4. Report Summary
Follow the report format in `AGENTS.md`: paste the last 15 lines of the real `npm run verify` output, list changed components with reasons, remaining intentional WARNs, and side-by-side screenshot paths.

List the exact IDs added (styles, atoms, molecules, organisms, and any templates/pages), their live preview paths (`/styles`, `/atoms`, `/molecules`, `/organisms`, `/templates`, `/pages`, `/item/<kind>/<id>`), and confirm they are immediately queryable via `rakitek-mcp`.
