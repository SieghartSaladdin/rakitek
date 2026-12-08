# Fidelity Report: garcy-project-tile

- **Kind / Level:** `ui` / `molecule`
- **Composes:** -
- **Reference Source:** `agency-portfolio/garcy-studio-nextjs` (`http://localhost:3081`)
- **Live Extract Preview:** `http://localhost:3085/preview/ui/garcy-project-tile`
- **Original state measured:** /best-branding/ (first `.service-project`)

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 5 | **0** | 19 |
| 1024x768 | 5 | **0** | 20 |

## Screenshot berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| 1920x980 | ![asli 1920](original-1920.jpg) | ![ekstrak 1920](extract-1920.jpg) |
| 1024x768 | ![asli 1024](original-1024.jpg) | ![ekstrak 1024](extract-1024.jpg) |

## Beda yang disengaja (WARN)

- fontRendered: proprietary Restart Soft / ABC Diatype Mono / Perfectly Nineties replaced by Figtree / Geist Mono / Newsreader italic (chosen by measured glyph width and inline line height).
- width: text width follows the substitute font.
- x/y: the preview places the component in the showcase stage, not at its spot in the original scene (position is not part of the component).
- text: white-label sample copy instead of the original brand copy.

Preview width is set to the original rail formula `calc(0.3 * (96vw - 8px))` so the tile is compared at the same size.
