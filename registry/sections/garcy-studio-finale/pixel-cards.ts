/** Resolve each card's image from coarse pixels to full resolution, sliding the cards in one after another. */
export function revealCards(cards: HTMLElement[], reduced: boolean) {
  const frames: number[] = [];
  const timers: number[] = [];
  cards.forEach((card, i) => {
    const img = card.querySelector("img");
    if (reduced || !img) {
      card.dataset.revealed = "true";
      return;
    }
    timers.push(
      window.setTimeout(() => {
        const canvas = document.createElement("canvas");
        const small = document.createElement("canvas");
        canvas.setAttribute("aria-hidden", "true");
        canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none;image-rendering:pixelated";
        card.append(canvas);
        card.dataset.revealed = "true";
        const ctx = canvas.getContext("2d");
        const sample = small.getContext("2d");
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / 900);
          if (ctx && sample && img.naturalWidth) {
            canvas.width = card.clientWidth;
            canvas.height = card.clientHeight;
            const cells = Math.max(4, Math.round(4 + p * p * 60));
            small.width = cells;
            small.height = Math.max(1, Math.round((cells * canvas.height) / canvas.width));
            const cover = Math.max(small.width / img.naturalWidth, small.height / img.naturalHeight);
            sample.drawImage(img, (small.width - img.naturalWidth * cover) / 2, (small.height - img.naturalHeight * cover) / 2, img.naturalWidth * cover, img.naturalHeight * cover);
            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(small, 0, 0, canvas.width, canvas.height);
          }
          if (p < 1) frames[i] = requestAnimationFrame(tick);
          else canvas.remove();
        };
        frames[i] = requestAnimationFrame(tick);
      }, i * 120),
    );
  });
  return () => {
    frames.forEach(cancelAnimationFrame);
    timers.forEach(clearTimeout);
  };
}
