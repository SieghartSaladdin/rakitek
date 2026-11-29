# Fidelity Report: loco-shuffle-text

- **Kind / Level:** `ui` / `atom`
- **Composes:** none
- **Sumber Referensi:** `http://localhost:3051/en` (`.c-home-about_link .c-button_label`)
- **Live Preview:** `http://localhost:3055/preview/ui/loco-shuffle-text`
- **Style:** `locomotive-editorial` (`css-modules`, 100% token `--rk-*`)

## Hasil `npm run fidelity`

| Viewport | Elemen Diukur | FAIL | WARN | Status |
| --- | ---: | ---: | ---: | --- |
| `1920x980` | 1 | **0** | 4 | **PASS** |
| `1024x768` | 1 | **0** | 4 | **PASS** |

## Screenshot Berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| `1920x980` | ![original 1920](original-1920.jpg) | ![extract 1920](extract-1920.jpg) |
| `1024x768` | ![original 1024](original-1024.jpg) | ![extract 1024](extract-1024.jpg) |

## Beda yang Disengaja (WARN)

- Font proprietary `HelveticaNowDisplay` diganti ke Google Font `Inter Tight` (width delta ~1%), menimbulkan WARN `fontRendered` dan `width`.
- Posisi `x`/`y` berbeda karena komponen dirender terpusat di stage preview standalone.
