# Fidelity Report: loco-work-archive

- **Kind / Level:** `section` / `organism`
- **Composes:** `ui/loco-shuffle-text`, `ui/loco-ruled-button`
- **Sumber Referensi:** `http://localhost:3051/en/work` (`.c-work-list`)
- **Live Preview:** `http://localhost:3055/preview/section/loco-work-archive`
- **Style:** `locomotive-editorial` (`css-modules`, 100% token `--rk-*`)

## Hasil `npm run fidelity`

| Viewport | Elemen Diukur | FAIL | WARN | Status |
| --- | ---: | ---: | ---: | --- |
| `1920x980` | 7 | **0** | 15 | **PASS** |
| `1024x768` | 7 | **0** | 15 | **PASS** |

## Screenshot Berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| `1920x980` | ![original 1920](original-1920.jpg) | ![extract 1920](extract-1920.jpg) |
| `1024x768` | ![original 1024](original-1024.jpg) | ![extract 1024](extract-1024.jpg) |

## Beda yang Disengaja (WARN)

- Font proprietary `HelveticaNowDisplay` -> `Inter Tight` dan `LocomotiveNew` -> `Instrument Serif` (overlay filter).
- Teks pengantar dan daftar proyek diganti data netral (`Solaris Mobility`, `Northstar Collective`, `The Harbor House`, `Verve Management`, `Apex Motors`).
