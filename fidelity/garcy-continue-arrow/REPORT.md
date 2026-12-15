# Fidelity Report: garcy-continue-arrow

- **Kind / Level:** `ui` / `atom`
- **Composes:** none
- **Reference Source:** `agency-portfolio/garcy-studio-nextjs` (`http://localhost:3081`, the source app in dev mode)
- **Live Extract Preview:** `http://localhost:3085/preview/ui/garcy-continue-arrow?rkFonts=original` (licensed source fonts from `apps/web/public/local-fonts/garcy-glass-noir/`)
- **Original state measured:** `/#/testimonials`: the available story continue arrow.

## Copy-first

Markup (the source React components), engine and CSS are copied from the source (`rakitek/source-parity`). The `data-rk-garcy` scope attribute sits on the copied root element itself, so the DOM has no extra wrapper:

- `StoryContinue.tsx` <- `src/components/experience/StoryScene.tsx`
- `OpeningContinue.tsx` <- `src/components/experience/OpeningScene.tsx`
- `button-effects.ts` <- `src/engine/effects/button-effects.ts`
- `dom.ts` <- `src/engine/dom.ts`
- `continue.css` <- `src/styles/tokens.css` + `src/styles/projects-final.css` + `src/styles/case.css`

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 1 | **0** | 1 |
| 1024x768 | 1 | **0** | 1 |

## Screenshot berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| 1920x980 | ![asli 1920](original-1920.jpg) | ![ekstrak 1920](extract-1920.jpg) |
| 1024x768 | ![asli 1024](original-1024.jpg) | ![ekstrak 1024](extract-1024.jpg) |

## Beda yang disengaja (WARN)

- x/y: the preview places the component on its own, not at its spot in the source scene (position is not part of the component).
