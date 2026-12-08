/** Reveal blocks as they scroll in; media resolves from coarse pixels to full resolution. */
export function revealOnScroll(root: HTMLElement, selector: string) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const frames = new Set<number>();
  const pixelate = (block: HTMLElement) => {
    const media = block.querySelector<HTMLImageElement | HTMLVideoElement>("img, video");
    if (reduced || !media) return;
    const canvas = document.createElement("canvas");
    const small = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none;image-rendering:pixelated";
    block.append(canvas);
    const ctx = canvas.getContext("2d");
    const sample = small.getContext("2d");
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 900);
      const w = media instanceof HTMLImageElement ? media.naturalWidth : media.videoWidth;
      const h = media instanceof HTMLImageElement ? media.naturalHeight : media.videoHeight;
      if (ctx && sample && w) {
        canvas.width = block.clientWidth;
        canvas.height = block.clientHeight;
        small.width = Math.max(4, Math.round(4 + p * p * 60));
        small.height = Math.max(1, Math.round((small.width * canvas.height) / canvas.width));
        const cover = Math.max(small.width / w, small.height / h);
        sample.drawImage(media, (small.width - w * cover) / 2, (small.height - h * cover) / 2, w * cover, h * cover);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(small, 0, 0, canvas.width, canvas.height);
      }
      if (p < 1) frames.add(requestAnimationFrame(tick));
      else canvas.remove();
    };
    frames.add(requestAnimationFrame(tick));
  };
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const block = entry.target as HTMLElement;
        observer.unobserve(block);
        block.dataset.revealed = "true";
        pixelate(block);
      }
    },
    { threshold: 0.08 },
  );
  root.querySelectorAll<HTMLElement>(selector).forEach((el) => observer.observe(el));
  return () => {
    observer.disconnect();
    frames.forEach(cancelAnimationFrame);
  };
}
