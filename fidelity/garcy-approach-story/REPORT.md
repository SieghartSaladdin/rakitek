# Fidelity Report: garcy-approach-story

- **Kind / Level:** `section` / `organism`
- **Composes:** none
- **Reference Source:** `agency-portfolio/garcy-studio-nextjs` (`http://localhost:3081`, the source app in dev mode)
- **Live Extract Preview:** `http://localhost:3085/preview/section/garcy-approach-story?rkFonts=original` (licensed source fonts from `apps/web/public/local-fonts/garcy-glass-noir/`)
- **Original state measured:** `/#/testimonials` (story runway at its end: copy shrunk, title, logos, testimonial rail). Extract: story scrolled to its end.

## Copy-first

Engine and CSS are copied from the source (`rakitek/source-parity`):

- `story.ts` <- `src/engine/scenes/story.ts`
- `story-carousel.ts` <- `src/engine/scenes/story-carousel.ts`
- `scene-effects.ts` <- `src/engine/scenes/scene-effects.ts`
- `pixel-text.ts` <- `src/engine/effects/pixel-text.ts`
- `card-effects.ts` <- `src/engine/effects/card-effects.ts`
- `dom.ts` <- `src/engine/dom.ts`
- `story.css` <- `src/styles/tokens.css` + `src/styles/opening.css` + `src/styles/moment-story.css` + `src/styles/projects-final.css` + `src/styles/case.css`

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 8 | **0** | 0 |
| 1024x768 | 8 | **0** | 0 |

## Screenshot berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| 1920x980 | ![asli 1920](original-1920.jpg) | ![ekstrak 1920](extract-1920.jpg) |
| 1024x768 | ![asli 1024](original-1024.jpg) | ![ekstrak 1024](extract-1024.jpg) |

## Beda yang disengaja (WARN)

- Tidak ada.
