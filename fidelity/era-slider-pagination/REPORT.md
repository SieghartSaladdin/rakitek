# Fidelity Report: era-slider-pagination

- **Kind / Level:** `ui` / `molecule`
- **Composes:** none
- **Reference Source:** `property-hospitality/era-residence-nextjs` (`http://localhost:3071/`)
- **Live Extract Preview:** `http://localhost:3075/preview/ui/era-slider-pagination`

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 5 | **0** | 12 |
| 1024x768 | 5 | **0** | 12 |

## Screenshot berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| 1920x980 | ![asli 1920](original-1920.jpg) | ![ekstrak 1920](extract-1920.jpg) |
| 1024x768 | ![asli 1024](original-1024.jpg) | ![ekstrak 1024](extract-1024.jpg) |

## Beda yang disengaja (WARN)

- fontRendered: Proprietary Maison Neue Extended replaced with Montserrat.
- x / y / width: Standalone preview centers pagination intrinsically rather than spanning 8-column slider slot.
