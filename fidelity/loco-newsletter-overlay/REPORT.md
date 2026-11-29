# Fidelity Report: loco-newsletter-overlay

- **Kind / Level:** `ui` / `molecule`
- **Composes:** none
- **Sumber Referensi:** `http://localhost:3051/en` (`.c-newsletter-modal` dalam keadaan terbuka di atas footer)
- **Live Preview:** `http://localhost:3055/preview/ui/loco-newsletter-overlay`
- **Style:** `locomotive-editorial` (`css-modules`, 100% token `--rk-*`)

## Hasil `npm run fidelity`

| Viewport | Elemen Diukur | FAIL | WARN | Status |
| --- | ---: | ---: | ---: | --- |
| `1920x980` | 5 | **0** | 11 | **PASS** |
| `1024x768` | 5 | **0** | 11 | **PASS** |

## Screenshot Berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| `1920x980` | ![original 1920](original-1920.jpg) | ![extract 1920](extract-1920.jpg) |
| `1024x768` | ![original 1024](original-1024.jpg) | ![extract 1024](extract-1024.jpg) |

## Beda yang Disengaja (WARN)

- Font proprietary `HelveticaNowDisplay` -> `Inter Tight` dan `LocomotiveNew` -> `Instrument Serif`.
- Posisi vertikal `y` berbeda karena pada web asli modal menempel pada posisi scroll footer, sedangkan pada preview tampil langsung di atas stage.
