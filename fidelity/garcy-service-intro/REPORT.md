# Fidelity Report: garcy-service-intro

- **Kind / Level:** `section` / `organism`
- **Composes:** none
- **Reference Source:** `agency-portfolio/garcy-studio-nextjs` (`http://localhost:3081`, the source app in dev mode)
- **Live Extract Preview:** `http://localhost:3085/preview/section/garcy-service-intro?rkFonts=original` (licensed source fonts from `apps/web/public/local-fonts/garcy-glass-noir/`)
- **Original state measured:** `/best-branding/` opener and client wall.

## Copy-first

Markup (the source React components), engine and CSS are copied from the source (`rakitek/source-parity`). The `data-rk-garcy` scope attribute sits on the copied root element itself, so the DOM has no extra wrapper:

- `ServiceIntro.tsx` <- `src/components/service/ServiceIntro.tsx`
- `service-page.ts` <- `src/engine/service-page.ts`
- `card-effects.ts` <- `src/engine/effects/card-effects.ts`
- `pixel-text.ts` <- `src/engine/effects/pixel-text.ts`
- `button-effects.ts` <- `src/engine/effects/button-effects.ts`
- `dom.ts` <- `src/engine/dom.ts`
- `intro.css` <- `src/styles/tokens.css` + `src/styles/opening.css` + `src/styles/moment-story.css` + `src/styles/projects-final.css` + `src/styles/service.css`
- `testimonial-videos.ts` <- `src/engine/testimonial-videos.ts`

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 6 | **0** | 3 |
| 1024x768 | 6 | **0** | 3 |

## Screenshot berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| 1920x980 | ![asli 1920](original-1920.jpg) | ![ekstrak 1920](extract-1920.jpg) |
| 1024x768 | ![asli 1024](original-1024.jpg) | ![ekstrak 1024](extract-1024.jpg) |

## Beda yang disengaja (WARN)

- text: neutral sample copy instead of the source's brand copy.
