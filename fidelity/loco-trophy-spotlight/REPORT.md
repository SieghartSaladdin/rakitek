# Fidelity Report: loco-trophy-spotlight

- **Kind / Level:** `section` / `organism`
- **Composes:** `ui/loco-ruled-button`
- **Sumber Referensi:** `http://localhost:3051/en` (`.c-home-summary`)
- **Live Preview:** `http://localhost:3055/preview/section/loco-trophy-spotlight`
- **Style:** `locomotive-editorial` (`css-modules`, 100% token `--rk-*`)

## Hasil `npm run fidelity`

| Viewport | Elemen Diukur | FAIL | WARN | Status |
| --- | ---: | ---: | ---: | --- |
| `1920x980` | 7 | **0** | 7 | **PASS** |
| `1024x768` | 7 | **0** | 7 | **PASS** |

## Screenshot Berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| `1920x980` | ![original 1920](original-1920.jpg) | ![extract 1920](extract-1920.jpg) |
| `1024x768` | ![original 1024](original-1024.jpg) | ![extract 1024](extract-1024.jpg) |

## Beda yang Disengaja (WARN)

- Font proprietary `HelveticaNowDisplay` -> `Inter Tight` (seluruh 7 elemen cocok 0 FAIL termasuk koordinat `x`/`y` dan ukuran kanvas 5:7).
- Monogram kanvas 3D diganti netral (`W` -> `M`, `DIGITAL CRAFT RECOGNITION`).
