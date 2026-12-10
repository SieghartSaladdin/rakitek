import { clamp, quadMatrix, tileMetrics, wrapPosition, type Point } from "./dome-math";
import { departTiles, tileFlight, zoomIntoTile } from "./exit";

export interface DomeTile {
  card: HTMLElement;
  image: HTMLElement | null;
  column: number;
  line: number;
}

export interface DomeControl {
  leave: () => Promise<void>;
  open: (card: HTMLElement) => Promise<void>;
  dispose: () => void;
}

/** Infinite barrel-warped gallery: drag, wheel or arrow keys pan a wrapped grid; the cursor pushes tiles apart like a lens. */
export function runDome(root: HTMLElement, surface: HTMLElement, tiles: DomeTile[], columns: number, rows: number, onPress: (card: HTMLElement) => void): DomeControl {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let x = 0, y = 0, tx = 0, ty = 0, vx = 0, vy = 0, cx = 0, cy = 0, ctx = 0, cty = 0, lens = 0, lensTarget = 0;
  let width = 0, height = 0, left = 0, top = 0, m = tileMetrics(1);
  let pointer: number | null = null, dragX = 0, dragY = 0, dragTX = 0, dragTY = 0, distance = 0, pressed: HTMLElement | null = null;
  let frame = 0, last = 0, running = false, active = true;

  function measure() {
    const b = root.getBoundingClientRect();
    left = b.left;
    top = b.top;
    width = root.clientWidth;
    height = root.clientHeight;
    m = tileMetrics(width);
    root.style.setProperty("--project-width", `${m.cardWidth}px`);
    root.style.setProperty("--project-height", `${m.cardHeight}px`);
    root.style.setProperty("--project-scale", String(m.cardWidth / 458));
  }
  function warp(px: number, py: number): Point {
    const nx = px / (width / 2), ny = py / (height / 2), f = 1 + 0.15 * (nx * nx + ny * ny);
    const wx = px * f, wy = py * f, dx = wx - cx, dy = wy - cy, reach = m.stepX * 1.5;
    const push = 0.25 * lens * Math.exp(-(dx * dx + dy * dy) / (reach * reach));
    return { x: wx + dx * push, y: wy + dy * push };
  }
  function inset(c: Point, a: Point, b: Point): Point {
    const da = Math.hypot(a.x - c.x, a.y - c.y) || 1, db = Math.hypot(b.x - c.x, b.y - c.y) || 1, gap = (m.stepX - m.cardWidth) / 2;
    return { x: c.x + gap * ((a.x - c.x) / da + (b.x - c.x) / db), y: c.y + gap * ((a.y - c.y) / da + (b.y - c.y) / db) };
  }
  function paint() {
    for (const t of tiles) {
      const px = wrapPosition(t.column * m.stepX + x, columns * m.stepX);
      const py = wrapPosition(t.line * m.stepY + y, rows * m.stepY);
      const visible = Math.abs(px) < width / 2 + m.stepX && Math.abs(py) < height / 2 + m.stepY;
      t.card.style.visibility = visible ? "visible" : "hidden";
      t.card.tabIndex = visible ? 0 : -1;
      if (!visible) continue;
      const hx = m.stepX / 2, hy = m.stepY / 2;
      const q = [warp(px - hx, py - hy), warp(px + hx, py - hy), warp(px - hx, py + hy), warp(px + hx, py + hy)];
      t.card.style.transform = quadMatrix([inset(q[0], q[1], q[2]), inset(q[1], q[0], q[3]), inset(q[2], q[0], q[3]), inset(q[3], q[1], q[2])], m.cardWidth, m.cardHeight);
      if (t.image) {
        const driftX = clamp((cx - px) / (m.stepX * 1.5), -1, 1) * 12 * lens, driftY = clamp((cy - py) / (m.stepX * 1.5), -1, 1) * 12 * lens;
        t.image.style.transform = `translate3d(${driftX}px,${driftY}px,0) scale(1.04)`;
      }
    }
  }
  function tick(now: number) {
    const f = Math.min(40, Math.max(0, now - last)) / 16.67;
    last = now;
    if (pointer === null && !reduced) {
      tx += vx * f;
      ty += vy * f;
      vx *= Math.pow(0.9, f);
      vy *= Math.pow(0.9, f);
    }
    const blend = reduced ? 1 : 1 - Math.pow(0.9, f);
    x += (tx - x) * blend;
    y += (ty - y) * blend;
    cx += (ctx - cx) * (1 - Math.pow(0.88, f));
    cy += (cty - cy) * (1 - Math.pow(0.88, f));
    const calm = 1 / (1 + (Math.abs(tx - x) + Math.abs(ty - y)) / 40);
    const want = reduced ? 0 : lensTarget * calm;
    lens += (want - lens) * (1 - Math.pow(0.92, f));
    paint();
    const moving = pointer !== null || Math.abs(x - tx) + Math.abs(y - ty) > 0.1 || Math.abs(cx - ctx) + Math.abs(cy - cty) > 0.1 || Math.abs(lens - want) > 0.001;
    running = moving && !document.hidden;
    if (running) frame = requestAnimationFrame(tick);
  }
  const wake = () => {
    if (running || !active) return;
    running = true;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };
  const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement, type: K, fn: (e: HTMLElementEventMap[K]) => void, opts?: AddEventListenerOptions) => {
    el.addEventListener(type, fn as EventListener, opts);
    return () => el.removeEventListener(type, fn as EventListener, opts);
  };
  const offs = [
    on(surface, "pointerdown", (e) => {
      if (!active || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      pressed = (e.target as Element).closest<HTMLElement>("[data-dome-tile]");
      distance = 0; pointer = e.pointerId; dragX = e.clientX; dragY = e.clientY; dragTX = tx; dragTY = ty; vx = vy = 0;
      surface.setPointerCapture(pointer);
      root.dataset.dragging = "true";
      wake();
    }),
    on(surface, "pointermove", (e) => {
      if (e.pointerType === "mouse") { ctx = e.clientX - left - width / 2; cty = e.clientY - top - height / 2; lensTarget = 1; wake(); }
      if (e.pointerId !== pointer) return;
      const dx = e.clientX - dragX, dy = e.clientY - dragY, speed = e.pointerType === "touch" ? 2.5 : 1.5;
      distance = Math.max(distance, Math.hypot(dx, dy));
      tx = dragTX + dx * speed; ty = dragTY + dy * speed;
      wake();
    }),
    on(surface, "pointerleave", () => { lensTarget = 0; wake(); }),
    on(surface, "pointerup", () => {
      if (active && pressed && distance < 7) onPress(pressed);
      pointer = null; pressed = null;
      delete root.dataset.dragging;
      wake();
    }),
    on(surface, "click", (e) => { if ((e.target as Element).closest("a") && !e.metaKey && !e.ctrlKey) e.preventDefault(); }),
    on(surface, "dragstart", (e) => e.preventDefault()),
    on(root, "wheel", (e) => {
      if (!active || e.ctrlKey) return;
      e.preventDefault();
      e.stopPropagation();
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? height : 1;
      tx -= e.deltaX * unit; ty -= e.deltaY * unit; vx = vy = 0;
      wake();
    }, { passive: false }),
    on(root, "keydown", (e) => {
      if (!active) return;
      const tile = (e.target as Element).closest<HTMLElement>("[data-dome-tile]");
      if (tile && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); onPress(tile); return; }
      const step = { ArrowLeft: [0.7, 0], ArrowRight: [-0.7, 0], ArrowUp: [0, 0.7], ArrowDown: [0, -0.7], PageUp: [0, 0.7], PageDown: [0, -0.7] }[e.key];
      if (e.key === "Home") { e.preventDefault(); tx = ty = 0; wake(); return; }
      if (!step || (e.target as Element).closest("button")) return;
      e.preventDefault();
      tx += step[0] * m.stepX; ty += step[1] * m.stepY;
      wake();
    }),
  ];
  const resize = () => { measure(); paint(); };
  window.addEventListener("resize", resize);
  measure();
  paint();
  const visible = () => tiles.filter((t) => t.card.style.visibility === "visible").map((t) => t.card);
  // Tiles fly in from beyond the edges; the gallery takes focus once they have landed.
  root.inert = true;
  const arrivals = reduced ? [surface.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180 })] : visible().map((card) => tileFlight(card, true, 1450, "cubic-bezier(.2,.7,.25,1)"));
  Promise.all(arrivals.map((a) => a.finished.catch(() => undefined))).then(() => {
    if (!active) return;
    root.inert = false;
    root.focus({ preventScroll: true });
  });
  const stop = () => {
    active = false;
    running = false;
    cancelAnimationFrame(frame);
    arrivals.forEach((a) => a.cancel());
    root.inert = true;
  };
  return {
    leave: async () => {
      const cards = visible();
      stop();
      await departTiles(cards, reduced);
    },
    open: async (card) => {
      const cards = visible();
      stop();
      await zoomIntoTile(root, surface, card, cards, reduced);
    },
    dispose: () => {
      stop();
      root.inert = false;
      offs.forEach((off) => off());
      window.removeEventListener("resize", resize);
    },
  };
}
