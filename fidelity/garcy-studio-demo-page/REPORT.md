# Fidelity Report: garcy-studio-demo-page

- **Kind / Level:** `page` / `page`
- **Composes:** `templates/garcy-stage-shell`, `sections/garcy-site-chrome`, `sections/garcy-intro-loader`, `sections/garcy-notification-stack`, `sections/garcy-tornado-gallery`, `sections/garcy-project-dome`, `sections/garcy-approach-story`, `sections/garcy-studio-finale`, `sections/garcy-case-hero`, `sections/garcy-case-blocks`, `sections/garcy-client-logo-wall`, `sections/garcy-testimonial-rail`, `ui/garcy-command-palette`, `ui/garcy-contact-window`
- **Reference Source:** `agency-portfolio/garcy-studio-nextjs` (`http://localhost:3081`)
- **Live Extract Preview:** `http://localhost:3085/preview/page/garcy-studio-demo-page`
- **Original state measured:** /studio/ (full stage: chrome + studio finale)

## Hasil pengukuran (`npm run fidelity`)

| Viewport | Elemen | FAIL | WARN |
| --- | ---: | ---: | ---: |
| 1920x980 | 13 | **0** | 25 |
| 1024x768 | 13 | **0** | 25 |

## Screenshot berdampingan

| Viewport | Asli | Ekstrak |
| --- | --- | --- |
| 1920x980 | ![asli 1920](original-1920.jpg) | ![ekstrak 1920](extract-1920.jpg) |
| 1024x768 | ![asli 1024](original-1024.jpg) | ![ekstrak 1024](extract-1024.jpg) |

## Beda yang disengaja (WARN)

- fontRendered: proprietary Restart Soft / ABC Diatype Mono / Perfectly Nineties replaced by Figtree / Geist Mono / Newsreader italic (chosen by measured glyph width and inline line height).
- width: text width follows the substitute font.
- x/y: the preview places the component in the showcase stage, not at its spot in the original scene (position is not part of the component).
- text: white-label sample copy instead of the original brand copy.
- color/backgroundColor: colours come from `--rk-*` tokens through color-mix, so they round by a few units (e.g. #000 -> 2,2,2).

## Verifikasi 2 langkah

Diukur ulang di `fix/garcy-case-scene` (scene `case` baru: klik tile di dome -> zoom -> halaman studi kasus).

1. **Data asli (assembly check):** copy dan media asli dari server sumber (`http://localhost:3081/assets/...`) plus dua track audio asli, lewat modul data sementara (tidak di-commit).
   - `/studio/` vs `#studio`: 14 elemen, **0 FAIL**, 17 WARN di 1920 dan 1024 (`step1-original-*` vs `step1-extract-*`).
   - Case hero, `/projects/aomu/` vs `#case/aomu` (hero, cover, panel deskripsi, intro, fakta, judul, logo, pill Back fixed, region, logo + command bar chrome): 12 elemen, **0 FAIL**, 17 WARN di 1920 dan 1024 (`step1-case-hero-*`).
   - Case body, baris pertama di-scroll ke atas setelah semua blok terungkap: 11 elemen, 2 FAIL, 21 WARN di 1920 dan 1024 (`step1-case-body-*`). Semua geometri blok, baris dan tombol cocok; dua FAIL adalah tinggi teks (`panelText` 140 vs 154, `panelHeading` 48 vs 72) karena Figtree lebih lebar dari Restart Soft sehingga copy asli AOMU turun satu baris lebih banyak. Ini batas font pengganti yang sama dengan di `garcy-case-blocks` (preview-nya memakai copy netral), bukan masalah perakitan; bukti ini tambahan dan tidak ikut gerbang.
2. **Data netral:** `demo-data.ts` + `demo-media.ts` + `demo-cases.ts` (Northwind, foto Unsplash, sembilan studi kasus netral). Pasangan `original-*`/`extract-*` di folder ini adalah run netral `/studio/` (13 elemen, tanpa dock karena data netral tidak membawa audio): **0 FAIL**, 25 WARN di 1920 dan 1024. Scene `#case/harbor` dan `#case/quarry` dicek di 1920, 1024 dan 375 (atas, tengah, akhir setelah semua blok terungkap): `scrollWidth == innerWidth` dan tanpa overflow di region case, tanpa teks terpotong, tanpa blok yang tertinggal tersembunyi. Pill Back fixed menimpa konten saat di-scroll, sama seperti aslinya.

Scene dipilih lewat hash URL (`/preview/page/garcy-studio-demo-page#studio`, `#case/<slug>`).

## Scene case

- Tile di dome dan hasil "Project" di palette membuka `#case/<slug>` (entri history baru, jadi tombol back browser kembali ke dome).
- Hero muncul lewat mosaic + naik 100px seperti `project-pages.ts`; body terungkap saat di-scroll; cover di-decode selama zoom.
- Back (pill fixed), "Back to projects" dan Escape menutup case dan menjalankan ulang dome (tile terbang masuk), seperti `closeProject`. Aslinya tidak punya link proyek berikutnya.
- Gesture scene (wheel, swipe, tombol) diabaikan di fase `case`, jadi halaman scroll biasa.

## Motion

Static fidelity cannot see motion. The motion audit (57 rows, original timing vs registry owner) and
the side-by-side frame sequences captured with identical CDP input live in [MOTION.md](MOTION.md)
and `motion/*.jpg`.
