# Fidelity Report: loco-editorial-footer

- **Kind / Level:** `section` / `organism`
- **Composes:** `ui/loco-shuffle-text`, `ui/loco-newsletter-overlay`
- **Sumber Referensi:** `http://localhost:3051/en` (`.c-footer`)
- **Live Preview:** `http://localhost:3055/preview/section/loco-editorial-footer`
- **Style:** `locomotive-editorial` (`css-modules`, 100% token `--rk-*`)

## Hasil `npm run fidelity`

| Viewport | Elemen Diukur | FAIL | WARN | Status |
| --- | ---: | ---: | ---: | --- |
| `1920x980` | 8 | **0** | 18 | **PASS** |
| `1024x768` | 8 | **0** | 18 | **PASS** |

## Screenshot Berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| `1920x980` | ![original 1920](original-1920.jpg) | ![extract 1920](extract-1920.jpg) |
| `1024x768` | ![original 1024](original-1024.jpg) | ![extract 1024](extract-1024.jpg) |

## Beda yang Disengaja (WARN)

- Font proprietary `LocomotiveNew` -> `Instrument Serif` (termasuk italic pada `<address>`) dan `HelveticaNowDisplay` -> `Inter Tight`.
- Alamat, koordinat, telepon, email (`hello@meridian.studio`), dan tautan eksternal diganti data netral dengan glyph SVG monoline.
