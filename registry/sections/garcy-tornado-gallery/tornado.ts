const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);

interface Item {
  card: HTMLElement;
  index: number;
  scatter: number;
  spin: number;
}

export interface TornadoControl {
  /** Cards fly up and off the stage; resolves when they are gone. */
  leave: () => Promise<void>;
  dispose: () => void;
}

const settle = (a: Animation) => a.finished.then(() => undefined, () => undefined);

/**
 * 3D tornado of cards: once the images decode (2s cap) they rise, assemble into a rotating
 * helix, and can be dragged (yaw/tilt/pan), wheeled horizontally, or steered with arrow keys.
 */
export function runTornado(scene: HTMLElement, gallery: HTMLElement, onExplore: () => void, onStart: () => void, formed = false): TornadoControl {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const items: Item[] = [...gallery.children].map((card, index) => ({
    card: card as HTMLElement,
    index,
    scatter: Math.random() - 0.5,
    spin: (Math.random() - 0.5) * 110,
  }));
  let angle = 0, yaw = 0, targetYaw = 0, tilt = 0, targetTilt = 0, pan = 0, targetPan = 0, velocity = 0;
  let flight = reduced || formed ? 3600 : 0, last = performance.now(), frame = 0, dragging = false, pointer: number | null = null, active = false;
  let lastX = 0, lastY = 0;
  const panLimit = () => scene.clientHeight * 0.3;

  function position() {
    const width = scene.clientWidth, height = scene.clientHeight, narrow = width < 600;
    const radius = Math.min(width * 0.38, 620), step = narrow ? 48 : 65;
    const cardWidth = narrow ? clamp(width * 0.29, 106, 150) : clamp(width * 0.15, 145, 195);
    gallery.style.transform = `translate3d(0,${pan}px,0) rotateX(${tilt}deg)`;
    for (const { card, index, scatter, spin } of items) {
      const a = index * (narrow ? 52 : 30) + angle + yaw, rad = (a * Math.PI) / 180, depth = Math.cos(rad);
      const targetY = (index - (items.length - 1) / 2) * step, time = flight - index * 38;
      const rise = reduced ? 1 : clamp(time / 1400);
      const assemble = reduced ? 1 : smooth(clamp((time - 950) / 1900));
      const lift = 1 - Math.pow(1 - rise, 3);
      const x = mix(scatter * width * 0.85, Math.sin(rad) * radius, assemble);
      const y = mix(height * 0.85 + index * 12, mix((index - (items.length - 1) / 2) * 27, targetY, assemble), lift);
      const z = mix(-220, depth * radius, assemble);
      card.style.width = `${cardWidth}px`;
      card.style.height = `${cardWidth * 1.32}px`;
      card.style.opacity = String(clamp(rise * 3));
      card.style.transform = `translate(-50%,-50%) translate3d(${x}px,${y}px,${z}px) rotateY(${a * assemble}deg) rotateZ(${spin * (1 - assemble)}deg)`;
      card.style.filter = `brightness(${0.4 + (depth + 1) * 0.22}) blur(${Math.max(0, -depth) * 1.2 * assemble}px)`;
    }
  }
  function tick(now: number) {
    if (!active) return;
    if (document.hidden) {
      frame = requestAnimationFrame(tick);
      return;
    }
    const delta = Math.min(now - last, 50);
    last = now;
    flight += delta;
    if (!dragging && !reduced) {
      angle += delta * 0.006;
      targetYaw += (velocity * delta) / 16.67;
      velocity *= Math.pow(0.94, delta / 16.67);
    }
    const k = 1 - Math.exp(-delta / 100);
    yaw = mix(yaw, targetYaw, k);
    tilt = mix(tilt, targetTilt, k);
    pan = mix(pan, targetPan, k);
    position();
    frame = requestAnimationFrame(tick);
  }
  const explore = () => {
    scene.dataset.explored = "true";
    onExplore();
  };
  const down = (e: PointerEvent) => {
    if (!active || e.button !== 0 || (e.target as Element).closest("button")) return;
    dragging = true;
    pointer = e.pointerId;
    velocity = 0;
    lastX = e.clientX;
    lastY = e.clientY;
    scene.setPointerCapture(pointer);
    scene.dataset.dragging = "true";
    explore();
  };
  const move = (e: PointerEvent) => {
    if (!dragging || e.pointerId !== pointer) return;
    const dx = e.clientX - lastX, dy = e.clientY - lastY;
    targetYaw += dx * 0.24;
    velocity = clamp(dx * 0.18, -4, 4);
    targetTilt = clamp(targetTilt - dy * 0.06, -16, 16);
    targetPan = clamp(targetPan + dy * 0.65, -panLimit(), panLimit());
    lastX = e.clientX;
    lastY = e.clientY;
  };
  const release = () => {
    dragging = false;
    pointer = null;
    delete scene.dataset.dragging;
  };
  const wheel = (e: WheelEvent) => {
    if (!active || e.ctrlKey || Math.abs(e.deltaY) > Math.abs(e.deltaX)) return;
    e.preventDefault();
    e.stopPropagation();
    targetYaw += (e.deltaX + e.deltaY) * 0.1;
    explore();
  };
  const key = (e: KeyboardEvent) => {
    if (!active || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home"].includes(e.key)) return;
    e.preventDefault();
    if (e.key === "ArrowLeft") targetYaw -= 24;
    if (e.key === "ArrowRight") targetYaw += 24;
    if (e.key === "ArrowUp") targetPan = clamp(targetPan + 70, -panLimit(), panLimit());
    if (e.key === "ArrowDown") targetPan = clamp(targetPan - 70, -panLimit(), panLimit());
    if (e.key === "Home") targetYaw = targetTilt = targetPan = velocity = 0;
    explore();
  };
  scene.addEventListener("pointerdown", down);
  scene.addEventListener("pointermove", move);
  scene.addEventListener("pointerup", release);
  scene.addEventListener("pointercancel", release);
  scene.addEventListener("lostpointercapture", release);
  scene.addEventListener("wheel", wheel, { passive: false });
  scene.addEventListener("keydown", key);
  window.addEventListener("resize", position);
  let disposed = false;
  const decoded = Promise.allSettled(items.map(({ card }) => card.querySelector("img")?.decode()));
  (formed ? Promise.resolve() : Promise.race([decoded, new Promise((r) => setTimeout(r, 2000))])).then(() => {
    if (disposed) return;
    active = true;
    last = performance.now();
    position();
    onStart();
    frame = requestAnimationFrame(tick);
  });
  const leave = async () => {
    active = false;
    cancelAnimationFrame(frame);
    const height = scene.clientHeight;
    await Promise.all(
      items.map(({ card, index, scatter, spin }) => {
        const from = card.style.transform;
        return settle(
          card.animate(
            reduced
              ? [{ opacity: 1 }, { opacity: 0 }]
              : [
                  { transform: from, opacity: 1 },
                  { transform: `${from} translate3d(${scatter * 180}px,40px,0) rotateZ(${spin * 0.1}deg)`, opacity: 1, offset: 0.15 },
                  { transform: `${from} translate3d(${scatter * 1800}px,${-height * 3}px,0) rotateZ(${spin * 3}deg)`, opacity: 0 },
                ],
            { duration: reduced ? 180 : 1500, delay: reduced ? 0 : index * 22, easing: "cubic-bezier(.55,0,.8,.4)", fill: "forwards" },
          ),
        );
      }),
    );
  };
  const dispose = () => {
    disposed = true;
    active = false;
    cancelAnimationFrame(frame);
    scene.removeEventListener("pointerdown", down);
    scene.removeEventListener("pointermove", move);
    scene.removeEventListener("pointerup", release);
    scene.removeEventListener("pointercancel", release);
    scene.removeEventListener("lostpointercapture", release);
    scene.removeEventListener("wheel", wheel);
    scene.removeEventListener("keydown", key);
    window.removeEventListener("resize", position);
  };
  return { leave, dispose };
}
