# Fidelity Report: garcy-site-chrome

- **Kind / Level:** `section` / `organism`
- **Composes:** `ui/garcy-command-bar`
- **Reference Source:** `agency-portfolio/garcy-studio-nextjs` (`http://localhost:3081`)
- **Live Extract Preview:** `http://localhost:3085/preview/section/garcy-site-chrome`
- **Original state measured:** /studio/ (logo, header actions, audio dock, since-line, motion toggle)

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 8 | **0** | 10 |
| 1024x768 | 8 | **0** | 10 |

## Screenshot berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| 1920x980 | ![asli 1920](original-1920.jpg) | ![ekstrak 1920](extract-1920.jpg) |
| 1024x768 | ![asli 1024](original-1024.jpg) | ![ekstrak 1024](extract-1024.jpg) |

## Beda yang disengaja (WARN)

- fontRendered: proprietary Restart Soft / ABC Diatype Mono / Perfectly Nineties replaced by Figtree / Geist Mono / Newsreader italic (chosen by measured glyph width and inline line height).
- text: white-label sample copy instead of the original brand copy.
- color/backgroundColor: colours come from `--rk-*` tokens through color-mix, so they round by a few units (e.g. #000 -> 2,2,2).

The Awwwards ribbon of the original is brand-specific and not extracted. The logo link keeps the UA `LinkText` colour like the original image link; the visible wordmark is `--rk-fg`.
