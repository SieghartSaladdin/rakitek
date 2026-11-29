# Fidelity Report: era-residence-card

- **Kind / Level:** `ui` / `molecule`
- **Composes:** none
- **Reference Source:** `property-hospitality/era-residence-nextjs` (`http://localhost:3071/apartments`)
- **Live Extract Preview:** `http://localhost:3075/preview/ui/era-residence-card`

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 5 | **0** | 20 |
| 1024x768 | 5 | **0** | 20 |

## Screenshot berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| 1920x980 | ![asli 1920](original-1920.jpg) | ![ekstrak 1920](extract-1920.jpg) |
| 1024x768 | ![asli 1024](original-1024.jpg) | ![ekstrak 1024](extract-1024.jpg) |

## Beda yang disengaja (WARN)

- fontRendered: Proprietary ambroise-francois-std & Maison Neue Extended replaced with Instrument Serif & Montserrat.
- text: White-label unit metadata (Garden Residence / No. 111).
- x / y: Standalone preview centered in viewport.
