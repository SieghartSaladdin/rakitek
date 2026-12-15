# Fidelity Report: garcy-command-palette

- **Kind / Level:** `ui` / `organism`
- **Composes:** none
- **Reference Source:** `agency-portfolio/garcy-studio-nextjs` (`http://localhost:3081`, the source app in dev mode)
- **Live Extract Preview:** `http://localhost:3085/preview/ui/garcy-command-palette?rkFonts=original` (licensed source fonts from `apps/web/public/local-fonts/garcy-glass-noir/`)
- **Original state measured:** `/studio/?open=search`: studio search open.

## Copy-first

Markup (the source React components), engine and CSS are copied from the source (`rakitek/source-parity`). The `data-rk-garcy` scope attribute sits on the copied root element itself, so the DOM has no extra wrapper:

- `SiteHeader.tsx` <- `src/components/layout/SiteHeader.tsx`
- `studio-menu.ts` <- `src/engine/menu/studio-menu.ts`
- `menu-search.ts` <- `src/engine/menu/menu-search.ts`
- `menu-effects.ts` <- `src/engine/menu/menu-effects.ts`
- `floppy.ts` <- `src/engine/menu/floppy.ts`
- `contact.ts` <- `src/engine/menu/contact.ts`
- `card-effects.ts` <- `src/engine/effects/card-effects.ts`
- `button-effects.ts` <- `src/engine/effects/button-effects.ts`
- `dom.ts` <- `src/engine/dom.ts`
- `menu.css` <- `src/styles/tokens.css` + `src/styles/opening.css` + `src/styles/moment-story.css` + `src/styles/projects-final.css` + `src/styles/case.css` + `src/styles/menu.css` + `src/styles/contact-floppy.css`
- `contact-steps.ts` <- `src/engine/menu/contact-steps.ts`
- `menu-markup.ts` <- `src/engine/menu/menu-markup.ts`

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 19 | **0** | 1 |
| 1024x768 | 19 | **0** | 1 |

## Screenshot berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| 1920x980 | ![asli 1920](original-1920.jpg) | ![ekstrak 1920](extract-1920.jpg) |
| 1024x768 | ![asli 1024](original-1024.jpg) | ![ekstrak 1024](extract-1024.jpg) |

## Beda yang disengaja (WARN)

- text: neutral sample copy instead of the source's brand copy.
- Standalone, the component also shows its own header keys behind the open window (the source hides its site header under the window through the page stage's `menu-underlay` class); inside the demo page the stage hides them like the source.
