# Fidelity Report: garcy-case-hero

- **Kind / Level:** `section` / `organism`
- **Composes:** none
- **Reference Source:** `agency-portfolio/garcy-studio-nextjs` (`http://localhost:3081`, the source app in dev mode)
- **Live Extract Preview:** `http://localhost:3085/preview/section/garcy-case-hero?rkFonts=original` (licensed source fonts from `apps/web/public/local-fonts/garcy-glass-noir/`)
- **Original state measured:** `/projects/aomu/` first viewport (hero grid and Back pill). Extract: neutral `harbor` case.

## Copy-first

Engine and CSS are copied from the source (`rakitek/source-parity`):

- `project-pages.ts` <- `src/engine/scenes/project-pages.ts`
- `card-effects.ts` <- `src/engine/effects/card-effects.ts`
- `dom.ts` <- `src/engine/dom.ts`
- `types.ts` <- `src/data/types.ts`
- `case.css` <- `src/styles/tokens.css` + `src/styles/opening.css` + `src/styles/projects-final.css` + `src/styles/case.css`

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 9 | **0** | 6 |
| 1024x768 | 9 | **0** | 6 |

## Screenshot berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| 1920x980 | ![asli 1920](original-1920.jpg) | ![ekstrak 1920](extract-1920.jpg) |
| 1024x768 | ![asli 1024](original-1024.jpg) | ![ekstrak 1024](extract-1024.jpg) |

## Beda yang disengaja (WARN)

- text: neutral sample copy instead of the source's brand copy.
