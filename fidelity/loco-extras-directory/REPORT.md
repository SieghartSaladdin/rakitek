# Fidelity Report: loco-extras-directory

- **Kind / Level:** `section` / `organism`
- **Composes:** `ui/loco-shuffle-text`, `ui/loco-shop-tile`
- **Sumber Referensi:** `http://localhost:3051/en` (`.c-home-extras`)
- **Live Preview:** `http://localhost:3055/preview/section/loco-extras-directory`
- **Style:** `locomotive-editorial` (`css-modules`, 100% token `--rk-*`)

## Hasil `npm run fidelity`

| Viewport | Elemen Diukur | FAIL | WARN | Status |
| --- | ---: | ---: | ---: | --- |
| `1920x980` | 6 | **0** | 16 | **PASS** |
| `1024x768` | 6 | **0** | 16 | **PASS** |

## Screenshot Berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| `1920x980` | ![original 1920](original-1920.jpg) | ![extract 1920](extract-1920.jpg) |
| `1024x768` | ![original 1024](original-1024.jpg) | ![extract 1024](extract-1024.jpg) |

## Beda yang Disengaja (WARN)

- Font proprietary `LocomotiveNew` -> `Instrument Serif` dan `HelveticaNowDisplay` -> `Inter Tight`.
- Daftar artikel, retreat budaya, dan produk toko diganti ke data netral tanpa merek asli (dengan `formatPrice` prop dan foto Unsplash).
