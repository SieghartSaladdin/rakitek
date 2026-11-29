# Fidelity Report: loco-shop-tile

- **Kind / Level:** `ui` / `molecule`
- **Composes:** `ui/loco-shuffle-text`
- **Sumber Referensi:** `http://localhost:3051/en` (`.c-shop-tile`, lebar kontainer disamakan ke `420px`)
- **Live Preview:** `http://localhost:3055/preview/ui/loco-shop-tile`
- **Style:** `locomotive-editorial` (`css-modules`, 100% token `--rk-*`)

## Hasil `npm run fidelity`

| Viewport | Elemen Diukur | FAIL | WARN | Status |
| --- | ---: | ---: | ---: | --- |
| `1920x980` | 6 | **0** | 21 | **PASS** |
| `1024x768` | 6 | **0** | 21 | **PASS** |

## Screenshot Berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| `1920x980` | ![original 1920](original-1920.jpg) | ![extract 1920](extract-1920.jpg) |
| `1024x768` | ![original 1024](original-1024.jpg) | ![extract 1024](extract-1024.jpg) |

## Beda yang Disengaja (WARN)

- Lebar kartu pada halaman asli disamakan ke `420px` (matching wrapper preview) sesuai aturan normalisasi kontainer.
- Font proprietary `HelveticaNowDisplay` diganti ke `Inter Tight`, dan copy produk diganti ke judul netral `Studio Archive Heavyweight Tee` (foto Unsplash).
