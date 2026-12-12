# Fidelity Report: garcy-contact-window

- **Kind / Level:** `ui` / `organism`
- **Composes:** none
- **Reference Source:** `agency-portfolio/garcy-studio-nextjs` (`http://localhost:3081`, the source app in dev mode)
- **Live Extract Preview:** `http://localhost:3085/preview/ui/garcy-contact-window?rkFonts=original` (licensed source fonts from `apps/web/public/local-fonts/garcy-glass-noir/`)
- **Original state measured:** `/contact/`: contact window, step 1.

## Copy-first

Engine and CSS are copied from the source (`rakitek/source-parity`):

- `contact.ts` <- `src/engine/menu/contact.ts`
- `menu-effects.ts` <- `src/engine/menu/menu-effects.ts`
- `button-effects.ts` <- `src/engine/effects/button-effects.ts`
- `dom.ts` <- `src/engine/dom.ts`
- `contact.css` <- `src/styles/tokens.css` + `src/styles/projects-final.css` + `src/styles/menu.css` + `src/styles/contact-floppy.css`

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 15 | **0** | 3 |
| 1024x768 | 15 | **0** | 3 |

## Screenshot berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| 1920x980 | ![asli 1920](original-1920.jpg) | ![ekstrak 1920](extract-1920.jpg) |
| 1024x768 | ![asli 1024](original-1024.jpg) | ![ekstrak 1024](extract-1024.jpg) |

## Beda yang disengaja (WARN)

- text: neutral sample copy instead of the source's brand copy.
