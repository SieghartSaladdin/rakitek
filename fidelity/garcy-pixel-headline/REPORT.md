# Fidelity Report: garcy-pixel-headline

- **Kind / Level:** `ui` / `atom`
- **Composes:** none
- **Reference Source:** `agency-portfolio/garcy-studio-nextjs` (`http://localhost:3081`, the source app in dev mode)
- **Live Extract Preview:** `http://localhost:3085/preview/ui/garcy-pixel-headline?rkFonts=original` (licensed source fonts from `apps/web/public/local-fonts/garcy-glass-noir/`)
- **Original state measured:** `/#/moment`: headline after the reveal and the italic word flip.

## Copy-first

Engine and CSS are copied from the source (`rakitek/source-parity`):

- `headline.ts` <- `src/engine/scenes/moment.ts`
- `dom.ts` <- `src/engine/dom.ts`
- `headline.css` <- `src/styles/tokens.css` + `src/styles/moment-story.css`

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 6 | **0** | 0 |
| 1024x768 | 6 | **0** | 0 |

## Screenshot berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| 1920x980 | ![asli 1920](original-1920.jpg) | ![ekstrak 1920](extract-1920.jpg) |
| 1024x768 | ![asli 1024](original-1024.jpg) | ![ekstrak 1024](extract-1024.jpg) |

## Beda yang disengaja (WARN)

- Tidak ada.
