# Fidelity Report: loco-ruled-button

- **Kind / Level:** `ui` / `atom`
- **Composes:** `ui/loco-shuffle-text`
- **Sumber Referensi:** `http://localhost:3051/en` (`.c-home-about_link`, lebar kontainer disamakan ke `360px`)
- **Live Preview:** `http://localhost:3055/preview/ui/loco-ruled-button`
- **Style:** `locomotive-editorial` (`css-modules`, 100% token `--rk-*`)

## Hasil `npm run fidelity`

| Viewport | Elemen Diukur | FAIL | WARN | Status |
| --- | ---: | ---: | ---: | --- |
| `1920x980` | 2 | **0** | 7 | **PASS** |
| `1024x768` | 2 | **0** | 7 | **PASS** |

## Screenshot Berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| `1920x980` | ![original 1920](original-1920.jpg) | ![extract 1920](extract-1920.jpg) |
| `1024x768` | ![original 1024](original-1024.jpg) | ![extract 1024](extract-1024.jpg) |

## Beda yang Disengaja (WARN)

- Lebar tombol pada halaman asli disamakan ke `360px` (matching wrapper preview) sesuai aturan normalisasi kontainer.
- Font proprietary `HelveticaNowDisplay` diganti ke `Inter Tight`, menimbulkan WARN `fontRendered` dan `label.width`.
- Posisi `x`/`y` berbeda karena komponen dirender terpusat di stage preview standalone.
