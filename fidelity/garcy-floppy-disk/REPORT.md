# Fidelity Report: garcy-floppy-disk

- **Kind / Level:** `ui` / `atom`
- **Composes:** none
- **Reference Source:** `agency-portfolio/garcy-studio-nextjs` (`http://localhost:3081`, the source app in dev mode)
- **Live Extract Preview:** `http://localhost:3085/preview/ui/garcy-floppy-disk?rkFonts=original` (licensed source fonts from `apps/web/public/local-fonts/garcy-glass-noir/`)
- **Original state measured:** `/studio/?open=search`: the floppy under the search window.

## Copy-first

Markup (the source React components), engine and CSS are copied from the source (`rakitek/source-parity`). The `data-rk-garcy` scope attribute sits on the copied root element itself, so the DOM has no extra wrapper:

- `floppy.ts` <- `src/engine/menu/floppy.ts`
- `menu-effects.ts` <- `src/engine/menu/menu-effects.ts`
- `grip.ts` <- `src/engine/menu/studio-menu.ts`
- `dom.ts` <- `src/engine/dom.ts`
- `floppy.css` <- `src/styles/tokens.css` + `src/styles/menu.css` + `src/styles/contact-floppy.css`

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 7 | **0** | 11 |
| 1024x768 | 7 | **0** | 11 |

## Screenshot berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| 1920x980 | ![asli 1920](original-1920.jpg) | ![ekstrak 1920](extract-1920.jpg) |
| 1024x768 | ![asli 1024](original-1024.jpg) | ![ekstrak 1024](extract-1024.jpg) |

## Beda yang disengaja (WARN)

- x/y: the preview places the component on its own, not at its spot in the source scene (position is not part of the component).
- text: neutral sample copy instead of the source's brand copy.
- The preview sets the window's text colour on its container: in the source the disk inherits it from the search dialog.
