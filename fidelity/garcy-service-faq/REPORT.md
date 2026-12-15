# Fidelity Report: garcy-service-faq

- **Kind / Level:** `section` / `organism`
- **Composes:** none
- **Reference Source:** `agency-portfolio/garcy-studio-nextjs` (`http://localhost:3081`, the source app in dev mode)
- **Live Extract Preview:** `http://localhost:3085/preview/section/garcy-service-faq?rkFonts=original` (licensed source fonts from `apps/web/public/local-fonts/garcy-glass-noir/`)
- **Original state measured:** `/best-branding/` scrolled to the FAQ. The item now holds the whole source ServiceDetails block (process, testimonials, FAQ, closing, related links), because the FAQ is one part of that module.

## Copy-first

Markup (the source React components), engine and CSS are copied from the source (`rakitek/source-parity`). The `data-rk-garcy` scope attribute sits on the copied root element itself, so the DOM has no extra wrapper:

- `ServiceDetails.tsx` <- `src/components/service/ServiceDetails.tsx`
- `TestimonialCard.tsx` <- `src/components/shared/TestimonialCard.tsx`
- `MultiLine.tsx` <- `src/components/shared/MultiLine.tsx`
- `VideoDialog.tsx` <- `src/components/layout/VideoDialog.tsx`
- `service-page.ts` <- `src/engine/service-page.ts`
- `card-effects.ts` <- `src/engine/effects/card-effects.ts`
- `pixel-text.ts` <- `src/engine/effects/pixel-text.ts`
- `button-effects.ts` <- `src/engine/effects/button-effects.ts`
- `dom.ts` <- `src/engine/dom.ts`
- `details.css` <- `src/styles/tokens.css` + `src/styles/opening.css` + `src/styles/moment-story.css` + `src/styles/projects-final.css` + `src/styles/menu.css` + `src/styles/case.css` + `src/styles/service.css`
- `testimonial-videos.ts` <- `src/engine/testimonial-videos.ts`

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 10 | **0** | 2 |
| 1024x768 | 10 | **0** | 2 |

## Screenshot berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| 1920x980 | ![asli 1920](original-1920.jpg) | ![ekstrak 1920](extract-1920.jpg) |
| 1024x768 | ![asli 1024](original-1024.jpg) | ![ekstrak 1024](extract-1024.jpg) |

## Beda yang disengaja (WARN)

- text: neutral sample copy instead of the source's brand copy.
