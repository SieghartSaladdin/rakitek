/** Dissolve (hide=true) or assemble an element through a 16px cell mask over 480ms. */
export function pixelMask(model: HTMLElement, hide: boolean): () => void {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => undefined;
  const start = performance.now();
  let frame = 0;
  const tick = (now: number) => {
    const p = Math.min(1, (now - start) / 480);
    const cut = hide ? p : 1 - p;
    let cells = "";
    for (let y = 0; y < 19; y++) {
      for (let x = 0; x < 18; x++) {
        if (((x * 73 + y * 137) % 101) / 101 > cut * 0.97) cells += `<rect x="${x * 16}" y="${y * 16}" width="16" height="16" fill="white"/>`;
      }
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="288" height="304">${cells}</svg>`;
    model.style.maskImage = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
    model.style.maskSize = "100% 100%";
    if (p < 1) frame = requestAnimationFrame(tick);
    else model.style.maskImage = "";
  };
  frame = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(frame);
}
