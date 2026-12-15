# Fidelity Report: garcy-intro-loader

- **Kind / Level:** `section` / `organism`
- **Composes:** none
- **Reference Source:** `agency-portfolio/garcy-studio-nextjs` (`http://localhost:3081`, the source app in dev mode)
- **Live Extract Preview:** `http://localhost:3085/preview/section/garcy-intro-loader?rkFonts=original` (licensed source fonts from `apps/web/public/local-fonts/garcy-glass-noir/`)
- **Original state measured:** `/`: loader after the load reveal (wordmark, buttons). The source plays its authored Lottie wordmark; the neutral preview has none and shows a static wordmark image (`logo.src`) through the source's own fallback path.

## Copy-first

Markup (the source React components), engine and CSS are copied from the source (`rakitek/source-parity`). The `data-rk-garcy` scope attribute sits on the copied root element itself, so the DOM has no extra wrapper:

- `EntryScene.tsx` <- `src/components/experience/EntryScene.tsx`
- `MultiLine.tsx` <- `src/components/shared/MultiLine.tsx`
- `atmosphere.ts` <- `src/engine/entry/atmosphere.ts`
- `dither.ts` <- `src/engine/entry/dither.ts`
- `entry-background.ts` <- `src/engine/entry/entry-background.ts`
- `logo-animation.ts` <- `src/engine/entry/logo-animation.ts`
- `dom.ts` <- `src/engine/dom.ts`
- `button-effects.ts` <- `src/engine/effects/button-effects.ts`
- `entry.css` <- `src/styles/tokens.css` + `src/styles/opening.css` + `src/styles/projects-final.css` + `src/styles/case.css`

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 10 | **0** | 2 |
| 1024x768 | 10 | **0** | 2 |

## Screenshot berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| 1920x980 | ![asli 1920](original-1920.jpg) | ![ekstrak 1920](extract-1920.jpg) |
| 1024x768 | ![asli 1024](original-1024.jpg) | ![ekstrak 1024](extract-1024.jpg) |

## Beda yang disengaja (WARN)

- text: neutral sample copy instead of the source's brand copy.
- Neutral data has no authored Lottie wordmark, so the loader shows its static wordmark image right after the load reveal; with `logo.lottieSrc` the copied `logo-animation.ts` plays it exactly like the source (see `../garcy-studio-demo-page/motion/loader-load.jpg`).
