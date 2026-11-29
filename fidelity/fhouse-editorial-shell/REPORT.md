# Fidelity Report: fhouse-editorial-shell

- **Kind / Level:** `template` / `template`
- **Source:** `company-profile/foundation-house-nextjs` (`.page-wrapper` + `body` fluid unit rules)
- **Extract:** `registry/templates/fhouse-editorial-shell` (`/preview/template/fhouse-editorial-shell`)
- **Style:** `foundation-stone` (`css-modules`, 100% `--rk-*` tokens)

## Shell Geometry Verification

- Desktop (`>= 992px`): sets `--rk-fh-unit` (`1.1111111111111112vw`), `line-height: 20px`, `overflow-x: clip`, accessible skip link, header slot, full-width `<main>` stack, and footer slot.
- Tablet/Mobile (`<= 991px`): switches fluid base unit to `15px`.
- Verified in full-page composition inside `fhouse-landing-page` (`0 FAIL` at `1920x980` and `1024x768`, `overflowX: 0` at `375x812`).
