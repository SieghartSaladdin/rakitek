# Fidelity Report: garcy-project-dome

- **Kind / Level:** `section` / `organism`
- **Composes:** none
- **Reference Source:** `agency-portfolio/garcy-studio-nextjs` (`http://localhost:3081`, the source app in dev mode)
- **Live Extract Preview:** `http://localhost:3085/preview/section/garcy-project-dome?rkFonts=original` (licensed source fonts from `apps/web/public/local-fonts/garcy-glass-noir/`)
- **Original state measured:** `/projects/`: dome after the tiles landed; `centerTile` = tile nearest the viewport centre.

## Copy-first

Engine and CSS are copied from the source (`rakitek/source-parity`):

- `dome.ts` <- `src/engine/scenes/dome.ts`
- `dome-math.ts` <- `src/engine/scenes/dome-math.ts`
- `card-effects.ts` <- `src/engine/effects/card-effects.ts`
- `dom.ts` <- `src/engine/dom.ts`
- `projects.css` <- `src/styles/tokens.css` + `src/styles/opening.css` + `src/styles/projects-final.css` + `src/styles/case.css`

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 7 | **0** | 3 |
| 1024x768 | 7 | **0** | 3 |

## Screenshot berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| 1920x980 | ![asli 1920](original-1920.jpg) | ![ekstrak 1920](extract-1920.jpg) |
| 1024x768 | ![asli 1024](original-1024.jpg) | ![ekstrak 1024](extract-1024.jpg) |

## Beda yang disengaja (WARN)

- text: neutral sample copy instead of the source's brand copy.
