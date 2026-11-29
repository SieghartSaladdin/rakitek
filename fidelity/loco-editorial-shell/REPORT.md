# Fidelity Report: loco-editorial-shell

- **Kind / Level:** `template` / `template`
- **Composes:** none
- **Sumber Referensi:** `agency-portfolio/locomotive-ca-nextjs` (`AppShell.tsx` + `en/page.tsx`)
- **Live Preview:** `http://localhost:3055/preview/template/loco-editorial-shell`
- **Style:** `locomotive-editorial` (`css-modules`, 100% token `--rk-*`)

## Geometri Shell & Verifikasi Visual

Template ini diuji di `1920x980` dan `1024x768` serta diverifikasi end-to-end melalui `pages/loco-agency-demo-page` (`0 FAIL` pada Step 1 dan Step 2).

| Viewport | Preview Template |
| --- | --- |
| `1920x980` | ![extract 1920](extract-1920.jpg) |
| `1024x768` | ![extract 1024](extract-1024.jpg) |

## Beda yang Disengaja (WARN)

- Template layout halaman: menyediakan skip-link aksesibilitas, slot header fixed yang mendeteksi posisi scroll (`overHero` untuk `mix-blend-mode: difference` dan `hiddenOnScroll`), slot hero full-bleed, stack `<main>`, dan slot footer.
- Geometri kanvas 100% mengikuti token `--rk-*` dari `locomotive-editorial` tanpa `Lenis` lokal.
