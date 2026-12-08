# Fidelity Report: garcy-stage-shell

- **Kind / Level:** `template` / `template`
- **Composes:** -
- **Reference Source:** `agency-portfolio/garcy-studio-nextjs` (`http://localhost:3081`)
- **Live Extract Preview:** `http://localhost:3085/preview/template/garcy-stage-shell`

Template tidak punya halaman asli tunggal untuk dibandingkan; yang dibuktikan adalah geometri cangkang. Bukti perakitan ada di `fidelity/garcy-studio-demo-page/` (0 FAIL terhadap `/studio/` asli).

## Verifikasi Geometri Shell

| Viewport | `shell` | `stage` | `scenes` | `chrome` | Overflow |
| --- | --- | --- | --- | --- | --- |
| 1920x980 | 0,0 1920x980 | 4,4 1912x972 | 4,4 1912x972 | 4,4 1912x972 | 0 |
| 1024x768 | 0,0 1024x768 | 4,4 1016x760 | 4,4 1016x760 | 4,4 1016x760 | 0 |

Stage `4,4 1912x972` at 1920 equals the original `.stage` (fixed, inset 4px, radius 20px). Data: `extract-1920.json`, `extract-1024.json`.

| Desktop 1920x980 | Laptop 1024x768 |
| --- | --- |
| ![shell 1920](extract-1920.jpg) | ![shell 1024](extract-1024.jpg) |
