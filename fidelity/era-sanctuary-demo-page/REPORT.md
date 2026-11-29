# Fidelity Report: era-sanctuary-demo-page

- **Kind / Level:** `page` / `page`
- **Composes:** `templates/era-sanctuary-template`, `sections/era-header-chrome`, `sections/era-hero`, `sections/era-benefits-slider`, `sections/era-quote-banner`, `sections/era-apartment-types`, `sections/era-amenities-showcase`, `sections/era-project-facts`, `sections/era-sea-views-cta`, `sections/era-footer`, `ui/era-book-call-modal`
- **Reference Source:** `property-hospitality/era-residence-nextjs` (`http://localhost:3071/`)
- **Live Extract Preview:** `http://localhost:3075/preview/page/era-sanctuary-demo-page`

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 7 | **0** | 17 |
| 1024x768 | 7 | **0** | 17 |

## Screenshot berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| 1920x980 | ![asli 1920](original-1920.jpg) | ![ekstrak 1920](extract-1920.jpg) |
| 1024x768 | ![asli 1024](original-1024.jpg) | ![ekstrak 1024](extract-1024.jpg) |

## Beda yang disengaja (WARN)

- fontRendered / letterSpacing: Proprietary ambroise-francois-std, sloop-script-three & Maison Neue Extended replaced with Instrument Serif, Italianno & Montserrat.
- text: Full white-label demo page copy (Solara Residences / Sardinia) verified visually for zero overlap, clipping, or horizontal overflow.
