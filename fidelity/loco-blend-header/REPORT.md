# Fidelity Report: loco-blend-header

- **Kind / Level:** `section` / `organism`
- **Composes:** `ui/loco-shuffle-text`
- **Sumber Referensi:** `http://localhost:3051/en/work` (`.c-header` mode solid di atas kanvas putih)
- **Live Preview:** `http://localhost:3055/preview/section/loco-blend-header`
- **Style:** `locomotive-editorial` (`css-modules`, 100% token `--rk-*`)

## Hasil `npm run fidelity`

| Viewport | Elemen Diukur | FAIL | WARN | Status |
| --- | ---: | ---: | ---: | --- |
| `1920x980` | 7 | **0** | 12 | **PASS** |
| `1024x768` | 7 | **0** | 9 | **PASS** |

## Screenshot Berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| `1920x980` | ![original 1920](original-1920.jpg) | ![extract 1920](extract-1920.jpg) |
| `1024x768` | ![original 1024](original-1024.jpg) | ![extract 1024](extract-1024.jpg) |

## Beda yang Disengaja (WARN)

- Font proprietary `HelveticaNowDisplay` -> `Inter Tight`.
- Nama brand diganti netral (`Locomotive®` -> `Meridian®`) dan ikon emoji remapped font asli diganti SVG monoline `currentColor`.
- Selisih pembulatan sub-pixel `gap` (`22.6667px` vs `22.6666px`) pada perhitungan CSS `calc(1.3333333333 * var(--rk-rem))`.
