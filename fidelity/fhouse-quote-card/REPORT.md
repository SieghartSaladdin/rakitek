# Fidelity Report: fhouse-quote-card

- **Kind / Level:** `ui` / `molecule`
- **Source:** `company-profile/foundation-house-nextjs` (`http://localhost:3061/`)
- **Extract:** `registry/ui/fhouse-quote-card` (`/preview/ui/fhouse-quote-card`)
- **Style:** `foundation-stone` (`css-modules`, 100% `--rk-*` tokens)

## Results (`npm run fidelity`)

| Viewport | Elements | FAIL | WARN | Status |
| --- | ---: | ---: | ---: | --- |
| `1920x980` | 5 | **0** | 26 | **PASS** |
| `1024x768` | 5 | **0** | 26 | **PASS** |

Editorial blockquote testimonial card; sibling `.div-block.is-nm.webgl` hidden on original during isolated card measurement so row 1 is not stretched by the WebGL canvas, and `StandalonePreview` unwrapped to the 3-column grid.

## Side-by-Side Screenshots

| Viewport | Original | Extract |
| --- | --- | --- |
| `1920x980` | ![Original 1920](original-1920.jpg) | ![Extract 1920](extract-1920.jpg) |
| `1024x768` | ![Original 1024](original-1024.jpg) | ![Extract 1024](extract-1024.jpg) |

## Intentional Differences (WARN)

- **Proprietary font substitution (`Helvetica Now Display` -> `Inter Tight`):** Width-matched open Google Font (`Inter Tight`, weights 400/500/700) replaces commercial `Helvetica Now Display`, keeping identical line wraps and container heights (`0 FAIL`).
- **Accessible muted ink token (`#7a7a7a` -> `#6d6d6d`):** `--rk-fg-muted` darkened slightly (RGB delta 13 <= 24) to meet WCAG AA 4.5:1 contrast on both `#ffffff` (5.15:1) and `#f1f3f6` (4.65:1).
- **White-label copy & photography (`Keystone` / `Northstone`):** Brand names, contact info, procedural 3D emblem, inline SVG icons, and Unsplash architectural photos replace original brand assets.
