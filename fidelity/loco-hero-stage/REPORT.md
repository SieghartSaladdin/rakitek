# Fidelity Report: loco-hero-stage

- **Kind / Level:** `section` / `organism`
- **Composes:** `ui/loco-shuffle-text`
- **Sumber Referensi:** `http://localhost:3051/en` (`.c-home-hero`, header fixed dilepas sementara agar tidak menutupi screenshot)
- **Live Preview:** `http://localhost:3055/preview/section/loco-hero-stage`
- **Style:** `locomotive-editorial` (`css-modules`, 100% token `--rk-*`)

## Hasil `npm run fidelity`

| Viewport | Elemen Diukur | FAIL | WARN | Status |
| --- | ---: | ---: | ---: | --- |
| `1920x980` | 4 | **0** | 7 | **PASS** |
| `1024x768` | 4 | **0** | 7 | **PASS** |

## Screenshot Berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| `1920x980` | ![original 1920](original-1920.jpg) | ![extract 1920](extract-1920.jpg) |
| `1024x768` | ![original 1024](original-1024.jpg) | ![extract 1024](extract-1024.jpg) |

## Beda yang Disengaja (WARN)

- Font proprietary `LocomotiveNew` -> `Instrument Serif` dan `HelveticaNowDisplay` -> `Inter Tight`.
- Nama brand & stempel emoji remapped diganti ke `Meridian®` + SVG monoline (`OPS | DES / DEV` dan `* STD`) serta latar belakang fallback gradien studio kirmizi gelap berbasis token `--rk-surface-elevated` dan `--rk-highlight`.
