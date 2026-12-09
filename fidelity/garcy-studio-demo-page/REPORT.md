# Fidelity Report: garcy-studio-demo-page

- **Kind / Level:** `page` / `page`
- **Composes:** `templates/garcy-stage-shell`, `sections/garcy-site-chrome`, `sections/garcy-intro-loader`, `sections/garcy-notification-stack`, `sections/garcy-tornado-gallery`, `sections/garcy-project-dome`, `sections/garcy-approach-story`, `sections/garcy-studio-finale`, `sections/garcy-client-logo-wall`, `sections/garcy-testimonial-rail`, `ui/garcy-command-palette`, `ui/garcy-contact-window`
- **Reference Source:** `agency-portfolio/garcy-studio-nextjs` (`http://localhost:3081`)
- **Live Extract Preview:** `http://localhost:3085/preview/page/garcy-studio-demo-page`
- **Original state measured:** /studio/ (full stage: chrome + studio finale)

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 13 | **0** | 25 |
| 1024x768 | 13 | **0** | 25 |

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
- color/backgroundColor: colours come from `--rk-*` tokens through color-mix, so they round by a few units (e.g. #000 -> 2,2,2).

## Verifikasi 2 langkah

1. **Data asli (assembly check):** copy dan media asli dari server sumber (`http://localhost:3081/assets/...`) plus dua track audio asli supaya dock audio ikut diukur. Hasil (ukur ulang setelah perbaikan motion): 14 elemen, **0 FAIL**, 17 WARN di 1920 dan 1024. Bukti: `step1-original-*.json/jpg` vs `step1-extract-*.json/jpg`. Jalur Lottie dicek di scene `#intro` dengan animasi uji inline.
2. **Data netral:** `demo-data.ts` + `demo-media.ts` (Northwind, foto Unsplash, logo teks). Pasangan `original-*`/`extract-*` di folder ini adalah run netral (13 elemen, tanpa dock karena data netral tidak membawa audio): 0 FAIL. Semua scene (`#intro #messages #moments #work #approach #studio`) dicek di 1920, 1024 dan 375: `scrollWidth == innerWidth` di semua kasus (tanpa overflow horizontal), tanpa teks terpotong atau tumpang tindih yang mengganggu.

Scene dipilih lewat hash URL (`/preview/page/garcy-studio-demo-page#studio`).

## Motion

Static fidelity cannot see motion. The motion audit (57 rows, original timing vs registry owner) and
the side-by-side frame sequences captured with identical CDP input live in [MOTION.md](MOTION.md)
and `motion/*.jpg`.
