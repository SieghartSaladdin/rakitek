# Fidelity Report: garcy-testimonial-rail

- **Kind / Level:** `section` / `organism`
- **Composes:** none
- **Reference Source:** `agency-portfolio/garcy-studio-nextjs` (`http://localhost:3081`, the source app in dev mode)
- **Live Extract Preview:** `http://localhost:3085/preview/section/garcy-testimonial-rail?rkFonts=original` (licensed source fonts from `apps/web/public/local-fonts/garcy-glass-noir/`)
- **Original state measured:** `/#/testimonials`: testimonial rail.

## Copy-first

Markup (the source React components), engine and CSS are copied from the source (`rakitek/source-parity`). The `data-rk-garcy` scope attribute sits on the copied root element itself, so the DOM has no extra wrapper:

- `TestimonialRail.tsx` <- `src/components/experience/StoryScene.tsx`
- `TestimonialCard.tsx` <- `src/components/shared/TestimonialCard.tsx`
- `MultiLine.tsx` <- `src/components/shared/MultiLine.tsx`
- `VideoDialog.tsx` <- `src/components/layout/VideoDialog.tsx`
- `story-carousel.ts` <- `src/engine/scenes/story-carousel.ts`
- `play-pixels.ts` <- `src/engine/effects/pixel-text.ts`
- `dom.ts` <- `src/engine/dom.ts`
- `rail.css` <- `src/styles/tokens.css` + `src/styles/opening.css` + `src/styles/moment-story.css` + `src/styles/projects-final.css` + `src/styles/case.css`
- `testimonial-videos.ts` <- `src/engine/testimonial-videos.ts`

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 5 | **0** | 1 |
| 1024x768 | 5 | **0** | 1 |

## Screenshot berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| 1920x980 | ![asli 1920](original-1920.jpg) | ![ekstrak 1920](extract-1920.jpg) |
| 1024x768 | ![asli 1024](original-1024.jpg) | ![ekstrak 1024](extract-1024.jpg) |

## Beda yang disengaja (WARN)

- text: neutral sample copy instead of the source's brand copy.
