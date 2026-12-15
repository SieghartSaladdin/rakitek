# Fidelity Report: garcy-client-logo-wall

- **Kind / Level:** `section` / `organism`
- **Composes:** none
- **Reference Source:** `agency-portfolio/garcy-studio-nextjs` (`http://localhost:3081`, the source app in dev mode)
- **Live Extract Preview:** `http://localhost:3085/preview/section/garcy-client-logo-wall?rkFonts=original` (licensed source fonts from `apps/web/public/local-fonts/garcy-glass-noir/`)
- **Original state measured:** `/best-branding/` service-page client wall (`.service-logos`, the module with `rotateLogos`).

## Copy-first

Markup (the source React components), engine and CSS are copied from the source (`rakitek/source-parity`). The `data-rk-garcy` scope attribute sits on the copied root element itself, so the DOM has no extra wrapper:

- `ClientLogos.tsx` <- `src/components/service/ServiceIntro.tsx`
- `service-page.ts` <- `src/engine/service-page.ts`
- `card-effects.ts` <- `src/engine/effects/card-effects.ts`
- `pixel-text.ts` <- `src/engine/effects/pixel-text.ts`
- `button-effects.ts` <- `src/engine/effects/button-effects.ts`
- `dom.ts` <- `src/engine/dom.ts`
- `logos.css` <- `src/styles/tokens.css` + `src/styles/opening.css` + `src/styles/moment-story.css` + `src/styles/projects-final.css` + `src/styles/service.css`
- `testimonial-videos.ts` <- `src/engine/testimonial-videos.ts`

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 2 | **0** | 8 |
| 1024x768 | 2 | **0** | 8 |

## Screenshot berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| 1920x980 | ![asli 1920](original-1920.jpg) | ![ekstrak 1920](extract-1920.jpg) |
| 1024x768 | ![asli 1024](original-1024.jpg) | ![ekstrak 1024](extract-1024.jpg) |

## Beda yang disengaja (WARN)

- x/y: the preview places the component on its own, not at its spot in the source scene (position is not part of the component).
- color/backgroundColor: colours come from `--rk-*` tokens (exact values, through `color-mix`), reported as `color(srgb ...)` instead of `rgb(...)`.
- borderTop/borderBottom: 0px borders report the inherited text colour, which follows the token colour.
