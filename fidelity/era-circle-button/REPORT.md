# Fidelity Report: era-circle-button

- **Kind / Level:** `ui` / `atom`
- **Composes:** none
- **Reference Source:** `property-hospitality/era-residence-nextjs` (`http://localhost:3071/`)
- **Live Extract Preview:** `http://localhost:3075/preview/ui/era-circle-button`

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 4 | **0** | 11 |
| 1024x768 | 4 | **0** | 11 |

## Screenshot berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| 1920x980 | ![asli 1920](original-1920.jpg) | ![ekstrak 1920](extract-1920.jpg) |
| 1024x768 | ![asli 1024](original-1024.jpg) | ![ekstrak 1024](extract-1024.jpg) |

## Beda yang disengaja (WARN)

- fontRendered: Proprietary Maison Neue Extended replaced with Google Font Montserrat.
- text: White-label CTA copy (View available residences).
- y / borderRadius: Standalone preview centered on viewport; overlay anchor uses circular focus ring.
