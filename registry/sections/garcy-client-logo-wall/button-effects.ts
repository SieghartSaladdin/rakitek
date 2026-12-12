import { applyTransform, ctx2d, type Motion } from "./dom";
import { scope } from "./scope";

const BUTTONS =
  "button:not(.video-play):not(.notifications):not(.studio-disk):not(.menu-close):not(.floppy-grip):not(.budget-selection):not(.menu-result),a.case-back,a.case-return";

/** Paint the control's own label/icon onto a solid fill (yellow, or white for the profile button). */
async function paintButton(button: HTMLElement, paint: CanvasRenderingContext2D, source: HTMLCanvasElement, r: DOMRect) {
  const profile = button.classList.contains("profile-button"), contact = button.classList.contains("contact");
  paint.fillStyle = profile ? "#fff" : "#ffff40";
  paint.fillRect(0, 0, source.width, source.height);
  const walker = document.createTreeWalker(button, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) if (walker.currentNode.textContent?.trim()) nodes.push(walker.currentNode as Text);
  for (const n of nodes) {
    const parent = n.parentElement;
    if (!parent) continue;
    const s = getComputedStyle(parent), range = document.createRange();
    range.selectNodeContents(n);
    const box = range.getBoundingClientRect();
    // Wrap the text so a zero-height marker measures the real alphabetic baseline.
    const wrap = document.createElement("span"), marker = document.createElement("span");
    wrap.style.cssText = "padding:0;margin:0;border:0";
    marker.style.cssText = "display:inline-block;width:0;height:0;padding:0;margin:0;border:0;vertical-align:baseline";
    n.before(wrap);
    wrap.append(n, marker);
    const baseline = marker.getBoundingClientRect().top;
    wrap.replaceWith(n);
    paint.font = `${s.fontStyle} ${s.fontWeight} ${parseFloat(s.fontSize) * 2}px ${s.fontFamily}`;
    paint.letterSpacing = s.letterSpacing === "normal" ? "0px" : `${parseFloat(s.letterSpacing) * 2}px`;
    paint.fillStyle = "#111";
    paint.textBaseline = "alphabetic";
    paint.fillText(applyTransform((n.textContent ?? "").trim(), s.textTransform), (box.left - r.left) * 2, (baseline - r.top) * 2);
  }
  for (const img of button.querySelectorAll("img")) {
    try {
      await img.decode();
      const box = img.getBoundingClientRect();
      paint.save();
      paint.filter = profile || button.classList.contains("menu-close") || contact ? "none" : "brightness(0)";
      paint.drawImage(img, (box.left - r.left) * 2, (box.top - r.top) * 2, box.width * 2, box.height * 2);
      paint.restore();
    } catch {
      /* image not decodable */
    }
  }
  if (contact || profile) {
    const pixels = paint.getImageData(0, 0, source.width, source.height), d = pixels.data;
    for (let i = 0; i < d.length; i += 4) {
      if (contact) {
        const light = (d[i] + d[i + 1] + d[i + 2]) / 765;
        d[i] = d[i + 1] = Math.round(255 * (1 - light));
        d[i + 2] = Math.round(64 * (1 - light));
      } else if (d[i] > 140 && d[i + 1] > 140 && d[i + 2] < 150) d[i] = d[i + 1] = d[i + 2] = 255;
    }
    paint.putImageData(pixels, 0, 0);
  }
}

/** Shared white-to-yellow pixel pulse on hover/focus for buttons and back links. */
export function setupButtonPixels(reduced: Motion) {
  scope.root.querySelectorAll<HTMLElement>(BUTTONS).forEach((button) => {
    if (button.dataset.pixelHoverReady) return;
    button.dataset.pixelHoverReady = "true";
    if (getComputedStyle(button).position === "static") button.style.position = "relative";
    const canvas = document.createElement("canvas"), source = document.createElement("canvas"), small = document.createElement("canvas");
    canvas.className = "button-pixels";
    canvas.setAttribute("aria-hidden", "true");
    button.append(canvas);
    const ctx = ctx2d(canvas), paint = ctx2d(source), sample = ctx2d(small);
    let frame = 0, hover = false, focus = false;
    async function update() {
      cancelAnimationFrame(frame);
      if ((button as HTMLButtonElement).disabled) return;
      if (!hover && !focus) {
        button.classList.remove("button-yellow", "button-pixelating");
        return;
      }
      const r = button.getBoundingClientRect();
      if (!r.width) return;
      source.width = canvas.width = Math.ceil(r.width * 2);
      source.height = canvas.height = Math.ceil(r.height * 2);
      await paintButton(button, paint, source, r);
      if (!hover && !focus) return;
      button.classList.add("button-pixelating");
      const start = performance.now();
      function tick(now: number) {
        const p = reduced.matches ? 1 : Math.min(1, (now - start) / 650);
        const block = Math.max(1, Math.round(Math.sin(p * Math.PI) * 12));
        small.width = Math.ceil(source.width / block);
        small.height = Math.ceil(source.height / block);
        sample.drawImage(source, 0, 0, small.width, small.height);
        ctx.imageSmoothingEnabled = false;
        ctx.globalAlpha = 1;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.globalAlpha = Math.min(1, p * 4);
        ctx.drawImage(small, 0, 0, canvas.width, canvas.height);
        if (p < 1) frame = requestAnimationFrame(tick);
        else {
          button.classList.add("button-yellow");
          button.classList.remove("button-pixelating");
        }
      }
      frame = requestAnimationFrame(tick);
    }
    button.addEventListener("pointerenter", () => { hover = true; update(); });
    button.addEventListener("pointerleave", () => { hover = false; update(); });
    button.addEventListener("focus", () => { focus = button.matches(":focus-visible"); update(); });
    button.addEventListener("blur", () => { focus = false; update(); });
  });
}

/** Rasterise the continue arrow coarse-to-fine whenever its control unlocks. */
export function setupArrowReveals(reduced: Motion) {
  scope.root.querySelectorAll<HTMLButtonElement>(".section-continue,.moment-continue").forEach((button) => {
    const canvas = document.createElement("canvas");
    canvas.className = "arrow-materialize";
    canvas.width = canvas.height = 72;
    canvas.setAttribute("aria-hidden", "true");
    button.append(canvas);
    const source = document.createElement("canvas");
    source.width = source.height = 72;
    const ink = ctx2d(source);
    ink.strokeStyle = "#ddd";
    ink.lineWidth = 3;
    ink.lineCap = "round";
    ink.beginPath();
    ink.moveTo(36, 21); ink.lineTo(36, 50); ink.moveTo(24, 39); ink.lineTo(36, 51); ink.lineTo(48, 39);
    ink.stroke();
    const small = document.createElement("canvas"), ctx = ctx2d(canvas);
    let ready = false, frame = 0;
    function sync() {
      const next = !button.disabled && (!button.classList.contains("story-continue") || button.classList.contains("available"));
      if (next === ready) return;
      ready = next;
      cancelAnimationFrame(frame);
      ctx.clearRect(0, 0, 72, 72);
      button.classList.remove("arrow-materializing");
      if (!ready || reduced.matches) return;
      button.classList.add("arrow-materializing");
      const start = performance.now();
      function tick(now: number) {
        const p = Math.min(1, (now - start) / 850), cells = Math.round(5 + 31 * p * p);
        small.width = small.height = cells;
        ctx2d(small).drawImage(source, 0, 0, cells, cells);
        ctx.clearRect(0, 0, 72, 72);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(small, 0, 0, 72, 72);
        if (p < 1) frame = requestAnimationFrame(tick);
        else {
          ctx.clearRect(0, 0, 72, 72);
          button.classList.remove("arrow-materializing");
        }
      }
      frame = requestAnimationFrame(tick);
    }
    new MutationObserver(sync).observe(button, { attributes: true, attributeFilter: ["disabled", "class"] });
    sync();
  });
}
