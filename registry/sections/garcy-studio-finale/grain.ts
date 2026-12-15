import { $, $$, clamp, ctx2d, ease, type Motion } from "./dom";

/** Static film grain the source story scene bakes for its viewport (the final scene inherits it). */
export function bakeGrain(viewport: HTMLElement) {
  // Static film grain for the viewport overlay (also inherited by the final scene).
  const grain = document.createElement("canvas");
  grain.width = grain.height = 128;
  const g = ctx2d(grain), noise = g.createImageData(128, 128);
  for (let i = 0; i < noise.data.length; i += 4) {
    const value = Math.floor(Math.random() * 256);
    noise.data[i] = noise.data[i + 1] = noise.data[i + 2] = value;
    noise.data[i + 3] = 255;
  }
  g.putImageData(noise, 0, 0);
  viewport.style.setProperty("--grain", `url("${grain.toDataURL()}")`);
}
