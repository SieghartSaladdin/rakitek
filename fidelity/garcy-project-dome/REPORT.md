# Fidelity Report: garcy-project-dome

- **Kind / Level:** `section` / `organism`
- **Composes:** `ui/garcy-project-tile`, `ui/garcy-glass-button`
- **Reference Source:** `agency-portfolio/garcy-studio-nextjs` (`http://localhost:3081`)
- **Live Extract Preview:** `http://localhost:3085/preview/section/garcy-project-dome`
- **Original state measured:** /projects/ (`.projects`, centre tile, controls)

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 7 | **0** | 12 |
| 1024x768 | 7 | **0** | 12 |

## Screenshot berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| 1920x980 | ![asli 1920](original-1920.jpg) | ![ekstrak 1920](extract-1920.jpg) |
| 1024x768 | ![asli 1024](original-1024.jpg) | ![ekstrak 1024](extract-1024.jpg) |

## Beda yang disengaja (WARN)

- fontRendered: proprietary Restart Soft / ABC Diatype Mono / Perfectly Nineties replaced by Figtree / Geist Mono / Newsreader italic (chosen by measured glyph width and inline line height).
- width: text width follows the substitute font.
- text: white-label sample copy instead of the original brand copy.
- color/backgroundColor: colours come from `--rk-*` tokens through color-mix, so they round by a few units (e.g. #000 -> 2,2,2).

Tiles are warped with `matrix3d`; the tile nearest the stage centre is compared (same algorithm, same viewport, so the same quad).

Re-measured on `fix/garcy-case-scene`: the dome now calls `onProjectPress` before the zoom, and
when no `onProjectOpen` is given and the project link is a same-page hash nobody handles, it
undoes the zoom and runs the gallery again (tiles fly back in, like the original `closeProject`
-> `dome.start()`), instead of staying zoomed into an empty stage. Layout is unchanged.
