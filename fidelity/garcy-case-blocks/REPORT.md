# Fidelity Report: garcy-case-blocks

- **Kind / Level:** `section` / `organism`
- **Composes:** -
- **Reference Source:** `agency-portfolio/garcy-studio-nextjs` (`http://localhost:3081`)
- **Live Extract Preview:** `http://localhost:3085/preview/section/garcy-case-blocks`
- **Original state measured:** /projects/aomu/ (rows, panel, wide media, paragraph, return)

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 11 | **0** | 26 |
| 1024x768 | 11 | **0** | 26 |

## Screenshot berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| 1920x980 | ![asli 1920](original-1920.jpg) | ![ekstrak 1920](extract-1920.jpg) |
| 1024x768 | ![asli 1024](original-1024.jpg) | ![ekstrak 1024](extract-1024.jpg) |

## Beda yang disengaja (WARN)

- fontRendered: proprietary Restart Soft / ABC Diatype Mono / Perfectly Nineties replaced by Figtree / Geist Mono / Newsreader italic (chosen by measured glyph width and inline line height).
- x/y: the preview places the component in the showcase stage, not at its spot in the original scene (position is not part of the component).
- text: white-label sample copy instead of the original brand copy.
- color/backgroundColor: colours come from `--rk-*` tokens through color-mix, so they round by a few units (e.g. #000 -> 2,2,2).
- borderTop/borderBottom: 0px borders inherit the token text colour.

Both sides are scrolled through once so every block is revealed, then the first row is scrolled to the top.

Re-measured on `fix/garcy-case-scene` after the reveal was ported from the original
`project-pages.ts`: blocks snapshot 75% of a screen ahead (inside the nearest scrolling ancestor),
reveal at 1% visibility through the shared `pixelCard` mosaic (1400 ms) while rising 100px
(1100 ms), and a new `layout="page"` drops the 4px paper margin so the body sits edge to edge
inside a host case page (as in the original). `caseRevealer` is exported for hosts that stage
other case blocks, e.g. the demo page's case hero.
