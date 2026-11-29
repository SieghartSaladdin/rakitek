# Fidelity Report: loco-team-manifesto

- **Kind / Level:** `section` / `organism`
- **Composes:** `ui/loco-ruled-button`
- **Sumber Referensi:** `http://localhost:3051/en` (`.c-home-about`)
- **Live Preview:** `http://localhost:3055/preview/section/loco-team-manifesto`
- **Style:** `locomotive-editorial` (`css-modules`, 100% token `--rk-*`)

## Hasil `npm run fidelity`

| Viewport | Elemen Diukur | FAIL | WARN | Status |
| --- | ---: | ---: | ---: | --- |
| `1920x980` | 6 | **0** | 15 | **PASS** |
| `1024x768` | 6 | **0** | 15 | **PASS** |

## Screenshot Berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| `1920x980` | ![original 1920](original-1920.jpg) | ![extract 1920](extract-1920.jpg) |
| `1024x768` | ![original 1024](original-1024.jpg) | ![extract 1024](extract-1024.jpg) |

## Beda yang Disengaja (WARN)

- Font proprietary `LocomotiveNew` -> `Instrument Serif` dan `HelveticaNowDisplay` -> `Inter Tight`.
- Stempel emoji remapped diganti SVG monoline `currentColor`, dan daftar anggota tim serta nama studio diganti ke data netral (`Claire Moreau`, `David Chen`, `Nadia Ouellet`, `Tomasz Kowalski`).
