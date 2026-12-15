# Fidelity Report: garcy-notification-card

- **Kind / Level:** `ui` / `molecule`
- **Composes:** none
- **Reference Source:** `agency-portfolio/garcy-studio-nextjs` (`http://localhost:3081`, the source app in dev mode)
- **Live Extract Preview:** `http://localhost:3085/preview/ui/garcy-notification-card?rkFonts=original` (licensed source fonts from `apps/web/public/local-fonts/garcy-glass-noir/`)
- **Original state measured:** `/#/opening`: front card of the collapsed stack after all four messages arrived.

## Copy-first

Markup (the source React components), engine and CSS are copied from the source (`rakitek/source-parity`). The `data-rk-garcy` scope attribute sits on the copied root element itself, so the DOM has no extra wrapper:

- `NotificationList.tsx` <- `src/components/experience/OpeningScene.tsx`
- `card.ts` <- `src/engine/opening.ts`
- `dom.ts` <- `src/engine/dom.ts`
- `card.css` <- `src/styles/tokens.css` + `src/styles/opening.css` + `src/styles/case.css`

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 8 | **0** | 4 |
| 1024x768 | 8 | **0** | 4 |

## Screenshot berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| 1920x980 | ![asli 1920](original-1920.jpg) | ![ekstrak 1920](extract-1920.jpg) |
| 1024x768 | ![asli 1024](original-1024.jpg) | ![ekstrak 1024](extract-1024.jpg) |

## Beda yang disengaja (WARN)

- text: neutral sample copy instead of the source's brand copy.
