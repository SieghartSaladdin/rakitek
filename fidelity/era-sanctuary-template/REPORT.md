# Fidelity Report: era-sanctuary-template

Sumber: `property-hospitality/era-residence-nextjs` (`src/components/layout/SiteShell.tsx`, `src/app/layout.tsx`)
Ekstrak: `registry/templates/era-sanctuary-template` (`http://localhost:3075/preview/template/era-sanctuary-template`)
Style: `era-sanctuary` (`css-modules`, semua warna lewat token `--rk-*`, tanpa hex)

Template tidak punya halaman asli tunggal untuk dibandingkan (shell dipakai semua halaman), jadi yang dibuktikan adalah geometri cangkang. Bukti perakitan sungguhan ada di `fidelity/era-sanctuary-demo-page/` (0 FAIL terhadap halaman `/` utuh).

## Verifikasi Geometri Shell

| Viewport | `shell` | `chromeSlot` | `heroSlot` | `sectionsSlot` | `footerSlot` | Overlap / Overflow | Status |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `1920x980` | `1920 x 998.3px` | `1920 x 57.5px` | `1920 x 470.4px` | `1920 x 294px` | `1920 x 176.4px` | 0 / 0 | **PASS** |
| `1024x768` | `1024 x 794.8px` | `1024 x 57.5px` | `1024 x 368.6px` | `1024 x 230.4px` | `1024 x 138.2px` | 0 / 0 | **PASS** |

Semua slot full-bleed (`x: 0`, lebar sama dengan viewport). Data ukur: `extract-1920.json` dan `extract-1024.json` di folder ini.

## Screenshot Shell

| Desktop `1920x980` | Laptop `1024x768` |
| --- | --- |
| ![template 1920](extract-1920.jpg) | ![template 1024](extract-1024.jpg) |

## Catatan Arsitektur
- Slot terurut: `chrome` (overlay 4 sudut), `hero`, `sections`, `footer`, dan `modal`, plus tautan lompat ke konten (`skipLinkLabel`).
- `shell` memakai `overflow-x: clip` dan `mainRegion` memakai `isolation: isolate` supaya section full-bleed tidak menciptakan scroll horizontal.
- Template tidak meng-import komponen lain (`composes: []`); halaman demo `era-sanctuary-demo-page` yang merangkai slotnya.
