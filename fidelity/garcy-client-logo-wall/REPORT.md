# Fidelity Report: garcy-client-logo-wall

- **Kind / Level:** `section` / `organism`
- **Composes:** -
- **Reference Source:** `agency-portfolio/garcy-studio-nextjs` (`http://localhost:3081`)
- **Live Extract Preview:** `http://localhost:3085/preview/section/garcy-client-logo-wall`
- **Original state measured:** /#/clients (`.logo-wall`)

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 2 | **0** | 4 |
| 1024x768 | 2 | **0** | 4 |

## Screenshot berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| 1920x980 | ![asli 1920](original-1920.jpg) | ![ekstrak 1920](extract-1920.jpg) |
| 1024x768 | ![asli 1024](original-1024.jpg) | ![ekstrak 1024](extract-1024.jpg) |

## Beda yang disengaja (WARN)

- fontRendered: proprietary Restart Soft / ABC Diatype Mono / Perfectly Nineties replaced by Figtree / Geist Mono / Newsreader italic (chosen by measured glyph width and inline line height).
- x/y: the preview places the component in the showcase stage, not at its spot in the original scene (position is not part of the component).

Logo images are not measured: their size follows each client's artwork, not the component. Preview uses neutral text logos.
