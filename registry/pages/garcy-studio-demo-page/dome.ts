import { CANVAS_IMAGES } from "./content";
import { $, $$, clamp, settle, targetEl, type Motion } from "./dom";
import { pixelCard } from "./card-effects";
import { createFrameLoop, flightOffset, gridCell, gridPeriods, quadMatrix, wrapPosition, type Point } from "./dome-math";
import { doc, win } from "./scope";

type Tile = { card: HTMLElement; image: HTMLImageElement; column: number; line: number; visible: boolean | null; loading?: boolean };

export type Dome = ReturnType<typeof createDome>;

/** Infinite dome/lens gallery: wrapped grid of project tiles projected through a barrel warp. */
export function createDome(reducedMotion: Motion, onProject: (id: string, card: HTMLElement) => void) {
  const root = $(".projects"), surface = $(".dome-surface", root);
  const templates = $$(".project-card", root).map((card) => card.cloneNode(true) as HTMLElement);
  let pool: Tile[] = [], columns = 0, rows = 0, left = 0, top = 0;
  let active = false, paused = reducedMotion.matches;
  let x = 0, y = 0, targetX = 0, targetY = 0, vx = 0, vy = 0, pointer: number | null = null;
  let dragX = 0, dragY = 0, dragTargetX = 0, dragTargetY = 0;
  let width = 0, height = 0, cardWidth = 0, cardHeight = 0, stepX = 0, stepY = 0;
  let cursorX = 0, cursorY = 0, cursorTargetX = 0, cursorTargetY = 0, lens = 0, lensTarget = 0;
  let entrance: Animation | undefined, departures: Animation[] = [], arrivals: Animation[] = [], arrivalRun = 0;
  let pressedCard: HTMLElement | null = null, dragDistance = 0;
  const cancelArrivals = () => { arrivalRun++; arrivals.forEach((a) => a.cancel()); arrivals = []; };

  function buildPool() {
    const periods = gridPeriods(templates.length);
    const cols = Math.ceil((Math.ceil(width / stepX) + 2) / periods.columns) * periods.columns;
    const nextRows = Math.ceil((Math.ceil(height / stepY) + 2) / periods.rows) * periods.rows;
    if (cols === columns && nextRows === rows) return;
    columns = cols; rows = nextRows;
    const fragment = document.createDocumentFragment();
    pool = [];
    for (let row = 0; row < rows; row++) for (let col = 0; col < columns; col++) {
      const column = col - Math.floor(columns / 2), line = row - Math.floor(rows / 2);
      const card = templates[gridCell(column, line, templates.length)].cloneNode(true) as HTMLElement;
      card.setAttribute("role", "link");
      card.setAttribute("aria-label", `View ${card.querySelector("h3")?.textContent ?? ""}`);
      card.tabIndex = -1;
      card.classList.add("dome-tile");
      const image = $<HTMLImageElement>("img", card);
      image.loading = "eager";
      image.removeAttribute("src");
      image.draggable = false;
      image.style.opacity = "0";
      fragment.append(card);
      pool.push({ card, image, column, line, visible: null });
    }
    surface.replaceChildren(fragment);
  }
  function loadTile(tile: Tile, priority: boolean) {
    if (tile.loading) return;
    tile.loading = true;
    const original = tile.image.dataset.deferSrc || tile.image.getAttribute("src") || "";
    const variants = CANVAS_IMAGES[original.replace(/^\//, "")];
    const wanted = cardWidth * Math.min(devicePixelRatio || 1, 2);
    const selected = variants?.find(([, w]) => w >= wanted) ?? variants?.at(-1);
    tile.image.fetchPriority = priority ? "high" : "low";
    tile.image.src = selected ? "/" + selected[0] : original;
    const show = () => { tile.image.style.opacity = "1"; };
    tile.image.decode().then(show, show);
  }
  function measure() {
    const bounds = root.getBoundingClientRect();
    left = bounds.left; top = bounds.top;
    width = root.clientWidth; height = root.clientHeight;
    cardWidth = clamp(width / 3.12, 245, 560);
    cardHeight = (cardWidth * 498.006) / 458;
    stepX = cardWidth + Math.max(4, cardWidth * 0.014);
    stepY = cardHeight + Math.max(4, cardWidth * 0.014);
    root.style.setProperty("--project-width", `${cardWidth}px`);
    root.style.setProperty("--project-height", `${cardHeight}px`);
    root.style.setProperty("--project-scale", String(cardWidth / 458));
    buildPool();
  }
  function warp(px: number, py: number): Point {
    const nx = px / (width / 2), ny = py / (height / 2), factor = 1 + 0.15 * (nx * nx + ny * ny);
    const wx = px * factor, wy = py * factor, dx = wx - cursorX, dy = wy - cursorY, reach = stepX * 1.5;
    const push = 0.25 * lens * Math.exp(-(dx * dx + dy * dy) / (reach * reach));
    return { x: wx + dx * push, y: wy + dy * push };
  }
  function inset(c: Point, a: Point, b: Point): Point {
    const da = Math.hypot(a.x - c.x, a.y - c.y) || 1, db = Math.hypot(b.x - c.x, b.y - c.y) || 1, gap = (stepX - cardWidth) / 2;
    return { x: c.x + gap * ((a.x - c.x) / da + (b.x - c.x) / db), y: c.y + gap * ((a.y - c.y) / da + (b.y - c.y) / db) };
  }
  function paint() {
    for (const tile of pool) {
      const px = wrapPosition(tile.column * stepX + x, columns * stepX);
      const py = wrapPosition(tile.line * stepY + y, rows * stepY);
      const visible = Math.abs(px) < width / 2 + stepX && Math.abs(py) < height / 2 + stepY;
      if (tile.visible !== visible) {
        tile.card.style.visibility = visible ? "visible" : "hidden";
        tile.card.setAttribute("aria-hidden", String(!visible));
        tile.card.tabIndex = visible ? 0 : -1;
        tile.visible = visible;
      }
      if (!visible) continue;
      loadTile(tile, Math.abs(px) < width / 2 && Math.abs(py) < height / 2);
      const q = [warp(px - stepX / 2, py - stepY / 2), warp(px + stepX / 2, py - stepY / 2), warp(px - stepX / 2, py + stepY / 2), warp(px + stepX / 2, py + stepY / 2)];
      const corners = [inset(q[0], q[1], q[2]), inset(q[1], q[0], q[3]), inset(q[2], q[0], q[3]), inset(q[3], q[1], q[2])];
      tile.card.style.transform = quadMatrix(corners, cardWidth, cardHeight);
      const driftX = clamp((cursorX - px) / (stepX * 1.5), -1, 1) * 12 * lens;
      const driftY = clamp((cursorY - py) / (stepX * 1.5), -1, 1) * 12 * lens;
      tile.image.style.transform = `translate3d(${driftX}px,${driftY}px,0) scale(1.04)`;
    }
  }
  function tick(_now: number, dt: number) {
    if (!active || document.hidden) return false;
    const f = dt / 16.67;
    if (pointer === null && !paused && !reducedMotion.matches) {
      targetX += vx * f; targetY += vy * f;
      vx *= Math.pow(0.9, f); vy *= Math.pow(0.9, f);
    }
    const blend = reducedMotion.matches ? 1 : 1 - Math.pow(0.9, f);
    x += (targetX - x) * blend; y += (targetY - y) * blend;
    cursorX += (cursorTargetX - cursorX) * (1 - Math.pow(0.88, f));
    cursorY += (cursorTargetY - cursorY) * (1 - Math.pow(0.88, f));
    const calm = 1 / (1 + (Math.abs(targetX - x) + Math.abs(targetY - y)) / 40);
    const desiredLens = paused || reducedMotion.matches ? 0 : lensTarget * calm;
    lens += (desiredLens - lens) * (1 - Math.pow(0.92, f));
    paint();
    return pointer !== null || Math.abs(x - targetX) + Math.abs(y - targetY) > 0.1 || Math.abs(vx) + Math.abs(vy) > 0.1 ||
      Math.abs(cursorX - cursorTargetX) + Math.abs(cursorY - cursorTargetY) > 0.1 || Math.abs(lens - desiredLens) > 0.001;
  }
  const loop = createFrameLoop(tick);
  const wake = () => { if (active && !document.hidden) loop.wake(); };

  surface.addEventListener("pointerdown", (e) => {
    if (!active || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    pressedCard = targetEl(e)?.closest<HTMLElement>(".dome-tile") ?? null;
    dragDistance = 0; pointer = e.pointerId; dragX = e.clientX; dragY = e.clientY; dragTargetX = targetX; dragTargetY = targetY; vx = vy = 0;
    surface.setPointerCapture(pointer);
    root.classList.add("dome-dragging");
    root.focus({ preventScroll: true });
    wake();
  });
  surface.addEventListener("pointermove", (e) => {
    if (!active) return;
    if (e.pointerType === "mouse") { cursorTargetX = e.clientX - left - width / 2; cursorTargetY = e.clientY - top - height / 2; lensTarget = 1; wake(); }
    if (e.pointerId !== pointer) return;
    const dx = e.clientX - dragX, dy = e.clientY - dragY;
    dragDistance = Math.max(dragDistance, Math.hypot(dx, dy));
    const speed = e.pointerType === "touch" ? 2.5 : 1.5;
    targetX = dragTargetX + dx * speed; targetY = dragTargetY + dy * speed; vx = vy = 0;
    wake();
  });
  surface.addEventListener("click", (e) => { if (targetEl(e)?.closest("a") && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) e.preventDefault(); });
  surface.addEventListener("dragstart", (e) => e.preventDefault());
  surface.addEventListener("pointerleave", () => { lensTarget = 0; wake(); });
  function release(e?: Event) {
    const card = pressedCard;
    pressedCard = null;
    if (e?.type === "pointerup" && active && dragDistance < 7 && card) onProject(card.dataset.project ?? "", card);
    pointer = null;
    root.classList.remove("dome-dragging");
    wake();
  }
  surface.addEventListener("pointerup", release);
  surface.addEventListener("pointercancel", release);
  surface.addEventListener("lostpointercapture", release);
  root.addEventListener("wheel", (e) => {
    if (!active || e.ctrlKey) return;
    e.preventDefault();
    e.stopPropagation();
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? height : 1;
    targetX -= e.deltaX * unit; targetY -= e.deltaY * unit; vx = vy = 0;
    wake();
  }, { passive: false });
  root.addEventListener("keydown", (e) => {
    const target = targetEl(e);
    if (!active || target?.closest("button")) return;
    const tile = target?.closest<HTMLElement>(".dome-tile");
    if (tile && ["Enter", " "].includes(e.key)) { e.preventDefault(); e.stopPropagation(); onProject(tile.dataset.project ?? "", tile); return; }
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "PageUp", "PageDown", " "].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    vx = vy = 0;
    if (e.key === "ArrowLeft") targetX += stepX * 0.7;
    if (e.key === "ArrowRight") targetX -= stepX * 0.7;
    if (e.key === "ArrowUp" || e.key === "PageUp") targetY += stepY * 0.7;
    if (e.key === "ArrowDown" || e.key === "PageDown") targetY -= stepY * 0.7;
    if (e.key === " ") targetY += (e.shiftKey ? 1 : -1) * height * 0.85;
    if (e.key === "Home") targetX = targetY = 0;
    wake();
  });

  const tileFlight = (card: HTMLElement, arriving: boolean, duration: number, easing: string) => {
    const { dx, dy } = flightOffset(card);
    const away = { translate: `${dx}px ${dy}px`, rotate: `${(Math.random() - 0.5) * 70}deg`, opacity: 0 };
    const home = { translate: "0 0", rotate: "0deg", opacity: 1 };
    return card.animate(arriving ? [away, home] : [home, away], { duration, delay: Math.random() * 160, easing, fill: arriving ? "backwards" : "forwards" });
  };
  function start() {
    entrance?.cancel();
    cancelArrivals();
    surface.style.opacity = "";
    active = true;
    root.inert = true;
    root.setAttribute("aria-hidden", "false");
    root.classList.add("projects-active");
    measure(); paint(); wake();
    const run = arrivalRun;
    if (reducedMotion.matches) arrivals = [(entrance = surface.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180 }))];
    else arrivals = pool.filter((t) => t.visible).map(({ card }) => tileFlight(card, true, 1450, "cubic-bezier(.2,.7,.25,1)"));
    Promise.all(arrivals.map(settle)).then(() => {
      if (active && run === arrivalRun) { root.inert = false; root.focus({ preventScroll: true }); }
    });
  }
  function stop() {
    // Hide before cancelling filled departures, otherwise tiles snap back during the fade.
    surface.style.opacity = "0";
    active = false;
    loop.stop();
    entrance?.cancel();
    cancelArrivals();
    departures.forEach((a) => a.cancel());
    departures = [];
    if (pointer !== null && surface.hasPointerCapture(pointer)) surface.releasePointerCapture(pointer);
    pointer = null; vx = vy = 0;
    root.inert = true;
    root.setAttribute("aria-hidden", "true");
    root.classList.remove("projects-active", "dome-dragging");
  }
  async function leave() {
    active = false; loop.stop(); root.inert = true; entrance?.cancel(); cancelArrivals();
    departures = pool.filter((t) => t.visible).map(({ card }) =>
      reducedMotion.matches ? card.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: "forwards" }) : tileFlight(card, false, 1200, "cubic-bezier(.45,0,.8,.3)"));
    await Promise.all(departures.map(settle));
    stop();
  }
  async function openProject(card: HTMLElement) {
    active = false; loop.stop(); entrance?.cancel(); cancelArrivals(); root.inert = true;
    const r = card.getBoundingClientRect();
    surface.style.transformOrigin = `${r.left + r.width / 2 - left}px ${r.top + r.height / 2 - top}px`;
    const effects = reducedMotion.matches ? [] : pool.filter((t) => t.visible).map((t) => ({ card: t.card, effect: pixelCard(t.card) }));
    await Promise.all(effects.map(({ effect }) => effect.prepare()));
    const pixelStart = performance.now();
    let pixelFrame = 0;
    const pixelate = (now: number) => {
      const p = Math.min(1, (now - pixelStart) / 900);
      effects.forEach(({ effect }) => effect.set(1 - p * 0.95));
      if (p < 1) pixelFrame = requestAnimationFrame(pixelate);
    };
    if (effects.length) pixelFrame = requestAnimationFrame(pixelate);
    const zoom = surface.animate(reducedMotion.matches ? [{ opacity: 1 }, { opacity: 0 }] : [{ transform: "scale(1)" }, { transform: "scale(2.8)" }],
      { duration: reducedMotion.matches ? 150 : 650, easing: "cubic-bezier(.65,0,.25,1)", fill: "forwards" });
    departures.push(zoom);
    await settle(zoom);
    if (!reducedMotion.matches) {
      const drop = root.animate([{ transform: "translateY(0)" }, { transform: "translateY(110%)" }], { duration: 950, easing: "cubic-bezier(.76,0,.24,1)", fill: "forwards" });
      departures.push(drop);
      await settle(drop);
    }
    cancelAnimationFrame(pixelFrame);
    effects.forEach(({ card }) => { card.classList.remove("card-resolving"); card.querySelector(".card-pixels")?.remove(); });
    stop();
    surface.style.transformOrigin = "";
  }
  function reset() { stop(); x = y = targetX = targetY = cursorX = cursorY = cursorTargetX = cursorTargetY = lens = lensTarget = 0; }
  win.addEventListener("resize", () => { if (active) { measure(); paint(); } });
  doc.addEventListener("visibilitychange", () => { if (document.hidden) loop.stop(); else wake(); });
  const prepare = () => Promise.resolve();
  return {
    prepare, start, stop, reset, leave, openProject,
    panBy(dx: number, dy: number) { targetX += dx * width; targetY += dy * height; wake(); },
    setPaused(value: boolean) { paused = value; if (value) vx = vy = 0; wake(); },
  };
}
