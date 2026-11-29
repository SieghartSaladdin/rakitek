# Fidelity Report: era-book-call-modal

- **Kind / Level:** `ui` / `organism`
- **Composes:** `ui/era-pill-button`
- **Reference Source:** `property-hospitality/era-residence-nextjs` (`http://localhost:3071/`)
- **Live Extract Preview:** `http://localhost:3075/preview/ui/era-book-call-modal`

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 7 | **0** | 16 |
| 1024x768 | 7 | **0** | 15 |

## Screenshot berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| 1920x980 | ![asli 1920](original-1920.jpg) | ![ekstrak 1920](extract-1920.jpg) |
| 1024x768 | ![asli 1024](original-1024.jpg) | ![ekstrak 1024](extract-1024.jpg) |

## Beda yang disengaja (WARN)

- fontRendered / letterSpacing: Proprietary sloop-script-three & Maison Neue Extended replaced with Italianno & Montserrat.
- borderTop / borderBottom: Close icon button renders explicit 1px circular border on root button element instead of inner wrapper.
