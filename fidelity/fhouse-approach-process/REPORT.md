# Fidelity Report: fhouse-approach-process

- **Kind / Level:** `section` / `organism`
- **Source:** `company-profile/foundation-house-nextjs` (`http://localhost:3061/`)
- **Extract:** `registry/sections/fhouse-approach-process` (`/preview/section/fhouse-approach-process`)
- **Style:** `foundation-stone` (`css-modules`, 100% `--rk-*` tokens)

## Results (`npm run fidelity`)

| Viewport | Elements | FAIL | WARN | Status |
| --- | ---: | ---: | ---: | --- |
| `1920x980` | 9 | **0** | 39 | **PASS** |
| `1024x768` | 9 | **0** | 38 | **PASS** |

Centered editorial approach header and 5-row numbered ledger paired with 50/50 split process column and floating violet CTA card.

## Side-by-Side Screenshots

| Viewport | Original | Extract |
| --- | --- | --- |
| `1920x980` | ![Original 1920](original-1920.jpg) | ![Extract 1920](extract-1920.jpg) |
| `1024x768` | ![Original 1024](original-1024.jpg) | ![Extract 1024](extract-1024.jpg) |

## Intentional Differences (WARN)

- **Proprietary font substitution (`Helvetica Now Display` -> `Inter Tight`):** Width-matched open Google Font (`Inter Tight`, weights 400/500/700) replaces commercial `Helvetica Now Display`, keeping identical line wraps and container heights (`0 FAIL`).
- **Accessible muted ink token (`#7a7a7a` -> `#6d6d6d`):** `--rk-fg-muted` darkened slightly (RGB delta 13 <= 24) to meet WCAG AA 4.5:1 contrast on both `#ffffff` (5.15:1) and `#f1f3f6` (4.65:1).
- **White-label copy & photography (`Keystone` / `Northstone`):** Brand names, contact info, procedural 3D emblem, inline SVG icons, and Unsplash architectural photos replace original brand assets.
