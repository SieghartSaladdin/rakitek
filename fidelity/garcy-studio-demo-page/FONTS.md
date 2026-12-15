# Font substitutes (garcy-glass-noir)

The source fonts are commercial and cannot ship. Each public substitute was chosen by measurement in the headless browser
(`apps/web/public/local-fonts/font-study.html`, local only): the original from `local-fonts/` and each free Google Fonts
candidate render the same text at the same size and weight/style.

- **Advance**: mean absolute difference of per-glyph advance widths (canvas `measureText` at 100px) over a–z, A–Z, 0–9 and
  common punctuation, divided by the original's total width.
- **Pixel**: share of differing ink pixels between the two renderings of a pangram line at 64px (XOR over the union of ink).
- **Width**: candidate total advance / original total advance (1.000 = same set width).
- **Score**: mean of advance and pixel (lower is closer). The sans score averages weights 400, 500 and 600.

## Restart Soft 400 / 500 / 600 (display, body)

| Candidate | Advance | Pixel | Width | Score |
|---|---|---|---|---|
| Figtree **(chosen)** | 0.048 | 0.687 | 1.000 | 0.368 |
| Nunito Sans | 0.066 | 0.709 | 1.000 | 0.387 |
| Urbanist | 0.075 | 0.728 | 0.956 | 0.401 |
| Gabarito | 0.067 | 0.736 | 0.963 | 0.402 |
| Rubik | 0.074 | 0.731 | 1.024 | 0.403 |
| Onest | 0.053 | 0.754 | 1.017 | 0.404 |
| Outfit | 0.072 | 0.747 | 0.983 | 0.410 |
| DM Sans | 0.062 | 0.760 | 1.011 | 0.411 |
| Plus Jakarta Sans | 0.090 | 0.750 | 1.051 | 0.420 |
| Manrope | 0.072 | 0.781 | 1.010 | 0.426 |

## Perfectly Nineties SemiBold Italic (accent)

| Candidate | Advance | Pixel | Width | Score |
|---|---|---|---|---|
| Instrument Serif **(chosen)** | 0.135 | 0.772 | 0.927 | 0.453 |
| Playfair Display | 0.214 | 0.783 | 1.207 | 0.498 |
| Lora | 0.202 | 0.812 | 1.195 | 0.507 |
| Newsreader | 0.215 | 0.802 | 1.194 | 0.508 |
| Fraunces | 0.234 | 0.822 | 1.229 | 0.528 |
| Young Serif | 0.346 | 0.810 | 1.345 | 0.578 |

## ABC Diatype Mono 400 (mono)

| Candidate | Advance | Pixel | Width | Score |
|---|---|---|---|---|
| DM Mono **(chosen)** | 0.000 | 0.311 | 1.000 | 0.156 |
| Geist Mono | 0.000 | 0.357 | 1.000 | 0.178 |
| IBM Plex Mono | 0.000 | 0.368 | 1.000 | 0.184 |
| JetBrains Mono | 0.000 | 0.455 | 1.000 | 0.227 |
| Space Mono | 0.020 | 0.799 | 1.020 | 0.409 |
| Martian Mono | 0.167 | 0.897 | 1.167 | 0.532 |
## Result

| Role | Original | Previous substitute | Chosen | Note |
|---|---|---|---|---|
| display, body | Restart Soft | Figtree | **Figtree** | Still the closest sans: same set width (1.000) and the lowest advance and pixel error. Restart Soft 600 is visibly heavier than Figtree 600; weight mapping is left to the source CSS. |
| accent | Perfectly Nineties SemiBold Italic | Newsreader | **Instrument Serif** | Closest advance by far (others run 19–35% wider). Google Fonts ships it at 400 only; the source CSS sets `font-synthesis: none`, so pages render the true 400 italic (the study canvas shows a synthesised 600). It sets about 7% narrower than the original. |
| mono | ABC Diatype Mono | Geist Mono | **DM Mono** | Same advance (every candidate except Space/Martian Mono is a 0.6 em mono); lowest pixel error. |

No letter-spacing or size-adjust is applied: the remaining width differences are within the scores above and a
`size-adjust` would need an `@font-face` the token file cannot carry.

Changed: `registry/styles/garcy-glass-noir/tokens.css` (`--rk-font-mono`, `--rk-font-accent`), and in `meta.json`
`fonts.mono`, `fonts.googleFontsUrl` and `originalFonts[].substitute`.

![original vs chosen vs previous](fonts-compare.jpg)

`fonts-compare.jpg`: for each role, the original (local licensed file), the chosen substitute and the previous one, same text, size and style.

## Effect on the page without `?rkFonts=original` (informational, not a gate)

Measured with the public fonts against the original measurements, before and after the change:

| Check | Before (Figtree, Geist Mono, Newsreader) | After (Figtree, DM Mono, Instrument Serif) |
|---|---|---|
| Neutral page `#studio` vs `original-*` (13 elements) | 1920: 0 FAIL, 19 WARN · 1024: 0 FAIL, 19 WARN | 1920: 0 FAIL, 19 WARN · 1024: 0 FAIL, 19 WARN |
| Case hero, source data, vs `step1-case-hero-original-*` (12 elements) | 1920: 0 FAIL, 12 WARN · 1024: 0 FAIL, 12 WARN | 1920: 0 FAIL, 12 WARN · 1024: 0 FAIL, 12 WARN |
| Case body, source data, vs `step1-case-body-original-*` (11 elements) | 1920: 1 FAIL, 14 WARN · 1024: 1 FAIL, 14 WARN | 1920: 1 FAIL, 14 WARN · 1024: 1 FAIL, 14 WARN |

The counts do not move. The measured boxes are set in the sans, whose best substitute is still Figtree, and the
mono boxes keep their size with either 0.6 em mono (`.case-meta` measures 472x39 with Geist Mono, DM Mono and
Diatype Mono alike); the WARN rows are the `fontRendered` name of each box. The remaining FAIL is a Figtree line
break in a case panel paragraph (`panelText.height` 140 vs 154). The gain from this change is in glyph shape
(pixel error) for the mono and in set width for the accent, which these box metrics do not capture.
