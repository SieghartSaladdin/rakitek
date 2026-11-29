# Fidelity Report: loco-agency-demo-page

- **Kind / Level:** `page` / `page`
- **Composes:** `templates/loco-editorial-shell`, `sections/loco-blend-header`, `sections/loco-hero-stage`, `sections/loco-trophy-spotlight`, `sections/loco-featured-index`, `sections/loco-team-manifesto`, `sections/loco-extras-directory`, `sections/loco-editorial-footer`
- **Sumber Referensi:** `http://localhost:3051/en` (seluruh halaman beranda 8 region)
- **Live Preview:** `http://localhost:3055/preview/page/loco-agency-demo-page`
- **Style:** `locomotive-editorial` (`css-modules`, 100% token `--rk-*`)

## Step 1: Verifikasi Perakitan 1:1 (Data Referensi Sementara vs `/en`)

| Viewport | Elemen Diukur | FAIL | WARN | Status |
| --- | ---: | ---: | ---: | --- |
| `1920x980` | 8 | **0** | 13 | **PASS** |
| `1024x768` | 8 | **0** | 12 | **PASS** |

## Step 2: Verifikasi Data Contoh Netral (`Meridian®`) & Cek Visual

| Viewport | Elemen Diukur | FAIL | WARN | Layout / Overflow |
| --- | ---: | ---: | ---: | --- |
| `1920x980` | 8 | **0** | 16 | `0` overlap, `0` clipping, `0` horizontal overflow |
| `1024x768` | 8 | **0** | 15 | `0` overlap, `0` clipping, `0` horizontal overflow |
| `375x812` | 6 sections | - | - | `scrollWidth: 375px`, `0` overlap, `0` horizontal overflow |

## Screenshot Berdampingan

| Viewport | Asli (`localhost:3051/en`) | Step 1 (Perakitan) | Step 2 (Netral `Meridian®`) |
| --- | --- | --- | --- |
| `1920x980` | ![original 1920](original-1920.jpg) | ![step1 1920](step1-1920.jpg) | ![extract 1920](extract-1920.jpg) |
| `1024x768` | ![original 1024](original-1024.jpg) | ![step1 1024](step1-1024.jpg) | ![extract 1024](extract-1024.jpg) |
| `375x812` | - | - | ![extract 375](extract-375.jpg) |

## Beda yang Disengaja (WARN)

- Font proprietary (`LocomotiveNew` -> `Instrument Serif`, `HelveticaNowDisplay` -> `Inter Tight`) pada seluruh 8 region.
- Step 2 mengganti seluruh brand dan aset menjadi `Meridian®` (`hello@meridian.studio`, SVG monoline, foto Unsplash) dengan total tinggi halaman `7781px` vs `7776px` asli, `0` horizontal overflow dan `0` overlap di `1920x980`, `1024x768`, dan `375x812`.
