import { $, baselineOf, ctx2d, type Motion } from "./dom";

/** The headline of the source moment scene (`createMomentScene` in moment.ts), lifted out with its timing intact. */
export function createHeadline(scene: HTMLElement, reducedMotion: Motion, updateReady: () => void = () => {}) {
  const pixels = $<HTMLCanvasElement>(".headline-pixels", scene);
  const headline = $(".moment-title", scene);
  let formed = true, headlineComplete = false, headlineHovered = false, headlineRun = 0;
  let active = true, revealAnimation = 0;
  const run = 0;
  const finishHeadline = () => { scene.classList.add("text-ready", "for-ready"); headlineComplete = true; updateReady(); };
  /** Rasterise the laid-out headline at 2x and reveal it through 8→4→2px noise cells. */
  function revealHeadline() {
    const revealId = ++headlineRun;
    cancelAnimationFrame(revealAnimation);
    scene.classList.remove("text-ready", "for-ready");
    if (headlineHovered) { scene.classList.add("text-ready"); return; }
    if (reducedMotion.matches) return finishHeadline();
    const ctx = ctx2d(pixels), buffer = document.createElement("canvas");
    buffer.width = 460; buffer.height = 108;
    const b = ctx2d(buffer, { willReadFrequently: true });
    b.fillStyle = "#e7e7e7";
    b.textBaseline = "alphabetic";
    const box = headline.getBoundingClientRect();
    headline.querySelectorAll<HTMLElement>(".moment-words>span:first-child,.moment-line>span").forEach((line) => {
      const rect = line.getBoundingClientRect(), style = getComputedStyle(line);
      b.font = `${style.fontWeight} ${parseFloat(style.fontSize) * 2}px ${style.fontFamily}`;
      b.letterSpacing = `${parseFloat(style.letterSpacing) * 2 || 0}px`;
      const baseline = baselineOf(line);
      const text = (line.textContent ?? "").toUpperCase(), width = b.measureText(text).width;
      b.fillText(text, (rect.left - box.left) * 2 + (rect.width * 2 - width) / 2, (baseline - box.top) * 2);
    });
    const source = b.getImageData(0, 0, 460, 108).data;
    pixels.width = 460; pixels.height = 108;
    const started = performance.now(), currentRun = run;
    const stale = () => !active || currentRun !== run || revealId !== headlineRun;
    function draw(now: number) {
      if (stale()) return;
      const p = Math.min(1, (now - started) / 1900);
      ctx.clearRect(0, 0, 460, 108);
      const size = p < 0.3 ? 8 : p < 0.65 ? 4 : 2;
      for (let y = 0; y < 108; y += size) for (let x = 0; x < 460; x += size) {
        const alpha = source[(y * 460 + x) * 4 + 3];
        if (alpha && ((x * 17 + y * 31) % 101) / 101 < p) {
          ctx.fillStyle = `rgba(231,231,231,${alpha / 255})`;
          ctx.fillRect(x, y, size, size);
        }
      }
      if (p < 1) { revealAnimation = requestAnimationFrame(draw); return; }
      scene.classList.add("text-ready");
      // Hold the words for 1.5s before the italic "for" slides in.
      setTimeout(() => {
        if (stale() || headlineHovered) return;
        scene.classList.add("for-ready");
        setTimeout(() => { if (!stale()) { headlineComplete = true; updateReady(); } }, 850);
      }, 1500);
    }
    revealAnimation = requestAnimationFrame(draw);
  }
  headline.addEventListener("pointerenter", (event) => {
    if (!active || !formed || event.pointerType !== "mouse") return;
    headlineHovered = true;
    headlineRun++;
    cancelAnimationFrame(revealAnimation);
    scene.classList.add("text-ready");
    scene.classList.remove("for-ready");
  });
  headline.addEventListener("pointerleave", (event) => {
    if (!active || event.pointerType !== "mouse" || !headlineHovered) return;
    headlineHovered = false;
    revealHeadline();
  });

  return {
    reveal: revealHeadline,
    stop() { active = false; headlineRun++; cancelAnimationFrame(revealAnimation); },
    get complete() { return headlineComplete; },
  };
}
