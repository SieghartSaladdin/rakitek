# Fidelity Report: garcy-approach-story

- **Kind / Level:** `section` / `organism`
- **Composes:** `ui/garcy-pixel-headline`, `ui/garcy-continue-arrow`, `sections/garcy-client-logo-wall`, `sections/garcy-testimonial-rail`
- **Reference Source:** `agency-portfolio/garcy-studio-nextjs` (`http://localhost:3081`)
- **Live Extract Preview:** `http://localhost:3085/preview/section/garcy-approach-story`
- **Original state measured:** /#/testimonials, runway at its end (`.story`)

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 8 | **0** | 14 |
| 1024x768 | 8 | **0** | 15 |

## Screenshot berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| 1920x980 | ![asli 1920](original-1920.jpg) | ![ekstrak 1920](extract-1920.jpg) |
| 1024x768 | ![asli 1024](original-1024.jpg) | ![ekstrak 1024](extract-1024.jpg) |

## Beda yang disengaja (WARN)

- fontRendered: proprietary Restart Soft / ABC Diatype Mono / Perfectly Nineties replaced by Figtree / Geist Mono / Newsreader italic (chosen by measured glyph width and inline line height).
- letterSpacing: same em value resolves to a slightly different px on the substitute font, or tokenised as em.
- color/backgroundColor: colours come from `--rk-*` tokens through color-mix, so they round by a few units (e.g. #000 -> 2,2,2).
- borderTop/borderBottom: 0px borders inherit the token text colour.

Measured with the internal runway scrolled to its end on both sides (progress 3.335 viewport heights).
