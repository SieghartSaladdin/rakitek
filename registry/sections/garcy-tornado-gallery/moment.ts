import { GALLERY_IMAGES } from "./content";
import { $, baselineOf, clamp, ctx2d, mix, settle, shuffle, smooth, targetEl, type Motion } from "./dom";
import { doc, fontFamily, win } from "./scope";

type Item = { card: HTMLDivElement; image: HTMLImageElement; index: number; scatter: number; spin: number };

export type MomentScene = ReturnType<typeof createMomentScene>;

/** "We design for that moment": a 3D tornado of cards that rises, assembles and can be dragged. */
export function createMomentScene(scene: HTMLElement, reducedMotion: Motion) {
  const gallery = $(".tornado-cards", scene);
  const pixels = $<HTMLCanvasElement>(".headline-pixels", scene);
  const headline = $(".moment-title", scene);
  const continueButton = $<HTMLButtonElement>(".moment-continue", scene);
  let formed = false, headlineComplete = false, headlineHovered = false, headlineRun = 0;
  let active = false, paused = reducedMotion.matches, frame = 0, revealAnimation = 0;
  let angle = 0, yaw = 0, targetYaw = 0, tilt = 0, targetTilt = 0, pan = 0, targetPan = 0, velocity = 0;
  let flightTime = 0, flightSpeed = 1, dragging = false, pointer: number | null = null;
  let lastPointerX = 0, lastPointerY = 0, last = 0, run = 0;
  let preparePromise: Promise<unknown> | null = null;
  let items: Item[] = [];
  const canContinue = () => active && (formed || (headlineComplete && flightTime >= 3500));
  function updateReady() {
    if (canContinue()) formed = true;
    continueButton.disabled = !formed;
  }

  function prepare(fresh = false) {
    if (fresh) { gallery.replaceChildren(); preparePromise = null; items = []; }
    if (preparePromise) return preparePromise;
    items = shuffle(GALLERY_IMAGES).map((asset, index) => {
      const card = document.createElement("div");
      card.className = "tornado-card";
      const image = new Image();
      image.alt = "";
      image.decoding = "async";
      image.width = asset.width;
      image.height = asset.height;
      image.src = asset.src;
      image.addEventListener("error", () => { card.style.visibility = "hidden"; });
      card.append(image);
      gallery.append(card);
      return { card, image, index, scatter: Math.random() - 0.5, spin: (Math.random() - 0.5) * 110 };
    });
    preparePromise = Promise.allSettled([
      ...items.map(({ image }) => image.decode()),
      document.fonts.load(`600 25px ${fontFamily("display")}`),
      document.fonts.load(`600 25px ${fontFamily("accent")}`),
    ]);
    position();
    return preparePromise;
  }

  function position() {
    const width = scene.clientWidth, height = scene.clientHeight, narrow = width < 600;
    const radius = Math.min(width * 0.38, 620), step = narrow ? 48 : 65;
    const cardWidth = narrow ? clamp(width * 0.29, 106, 150) : clamp(width * 0.15, 145, 195);
    gallery.style.transform = `translate3d(0,${pan}px,0) rotateX(${tilt}deg)`;
    items.forEach(({ card, index, scatter, spin }) => {
      const a = index * (narrow ? 52 : 30) + angle + yaw, radians = (a * Math.PI) / 180, depth = Math.cos(radians);
      const targetY = (index - (items.length - 1) / 2) * step, time = flightTime - index * 38;
      const rise = reducedMotion.matches ? 1 : clamp(time / 1400);
      const assemble = reducedMotion.matches ? 1 : smooth(clamp((time - 950) / 1900));
      const lift = 1 - Math.pow(1 - rise, 3);
      const x = mix(scatter * width * 0.85, Math.sin(radians) * radius, assemble);
      const y = mix(height * 0.85 + index * 12, mix((index - (items.length - 1) / 2) * 27, targetY, assemble), lift);
      const z = mix(-220, depth * radius, assemble);
      card.style.width = `${cardWidth}px`;
      card.style.height = `${cardWidth * 1.32}px`;
      card.style.opacity = String(clamp(rise * 3));
      card.style.transform = `translate(-50%,-50%) translate3d(${x}px,${y}px,${z}px) rotateY(${a * assemble}deg) rotateZ(${spin * (1 - assemble)}deg)`;
      card.style.filter = `brightness(${0.4 + (depth + 1) * 0.22}) blur(${Math.max(0, -depth) * 1.2 * assemble}px)`;
    });
  }

  function tick(now: number) {
    if (!active || document.hidden) return;
    const delta = Math.min(now - last, 50);
    last = now;
    flightTime += delta * flightSpeed;
    if (!paused && !dragging) {
      angle += delta * 0.006;
      targetYaw += (velocity * delta) / 16.67;
      velocity *= Math.pow(0.94, delta / 16.67);
    }
    const k = 1 - Math.exp(-delta / 100);
    yaw = mix(yaw, targetYaw, k);
    tilt = mix(tilt, targetTilt, k);
    pan = mix(pan, targetPan, k);
    position();
    updateReady();
    const moving = Math.abs(targetYaw - yaw) > 0.02 || Math.abs(targetPan - pan) > 0.1 || Math.abs(targetTilt - tilt) > 0.02;
    if (!paused || flightTime < 3600 || dragging || moving) frame = requestAnimationFrame(tick);
  }
  function wake() {
    cancelAnimationFrame(frame);
    if (active && !document.hidden) { last = performance.now(); frame = requestAnimationFrame(tick); }
  }
  const panLimit = () => scene.clientHeight * 0.3;

  scene.addEventListener("pointerdown", (event) => {
    if (!active || event.button !== 0 || targetEl(event)?.closest("button")) return;
    dragging = true; pointer = event.pointerId; velocity = 0;
    lastPointerX = event.clientX; lastPointerY = event.clientY;
    scene.setPointerCapture(pointer);
    scene.classList.add("explored", "dragging");
    wake();
  });
  scene.addEventListener("pointermove", (event) => {
    if (!dragging || event.pointerId !== pointer) return;
    const dx = event.clientX - lastPointerX, dy = event.clientY - lastPointerY;
    targetYaw += dx * 0.24;
    velocity = clamp(dx * 0.18, -4, 4);
    targetTilt = clamp(targetTilt - dy * 0.06, -16, 16);
    targetPan = clamp(targetPan + dy * 0.65, -panLimit(), panLimit());
    lastPointerX = event.clientX; lastPointerY = event.clientY;
  });
  const release = () => { dragging = false; pointer = null; scene.classList.remove("dragging"); };
  scene.addEventListener("pointerup", release);
  scene.addEventListener("pointercancel", release);
  scene.addEventListener("lostpointercapture", release);
  scene.addEventListener("wheel", (event) => {
    if (!active || event.ctrlKey || Math.abs(event.deltaY) > Math.abs(event.deltaX)) return;
    event.preventDefault();
    event.stopPropagation();
    targetYaw += (event.deltaX + event.deltaY) * 0.1;
    scene.classList.add("explored");
    wake();
  }, { passive: false });
  scene.addEventListener("keydown", (event) => {
    if (!active || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home"].includes(event.key)) return;
    event.preventDefault();
    if (event.key === "ArrowLeft") targetYaw -= 24;
    if (event.key === "ArrowRight") targetYaw += 24;
    if (event.key === "ArrowUp") targetPan = clamp(targetPan + 70, -panLimit(), panLimit());
    if (event.key === "ArrowDown") targetPan = clamp(targetPan - 70, -panLimit(), panLimit());
    if (event.key === "Home") { targetYaw = targetTilt = targetPan = velocity = 0; }
    scene.classList.add("explored");
    wake();
  });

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

  async function start({ speed = 1 } = {}) {
    flightSpeed = speed;
    active = true; formed = false; headlineComplete = false; continueButton.disabled = true;
    const currentRun = ++run;
    await Promise.race([prepare(true), new Promise((r) => setTimeout(r, 2000))]);
    if (!active || currentRun !== run) return;
    scene.classList.add("moment-active");
    flightTime = reducedMotion.matches ? 3600 : 0;
    last = performance.now();
    position();
    frame = requestAnimationFrame(tick);
    setTimeout(() => { if (active && currentRun === run) revealHeadline(); }, reducedMotion.matches ? 0 : 1300);
  }
  function reset() {
    active = false; formed = false; headlineComplete = false; continueButton.disabled = true;
    run++; headlineRun++; headlineHovered = false; dragging = false; velocity = 0; flightTime = 0;
    yaw = targetYaw = tilt = targetTilt = pan = targetPan = 0;
    cancelAnimationFrame(frame);
    cancelAnimationFrame(revealAnimation);
    scene.classList.remove("moment-leaving");
    items.forEach(({ card }) => card.getAnimations().forEach((a) => a.cancel()));
    scene.classList.remove("moment-active", "text-ready", "for-ready", "explored", "dragging");
    ctx2d(pixels).clearRect(0, 0, pixels.width, pixels.height);
  }
  function setPaused(value: boolean) {
    paused = value;
    cancelAnimationFrame(frame);
    last = performance.now();
    if (active && !document.hidden) frame = requestAnimationFrame(tick);
  }
  doc.addEventListener("visibilitychange", () => setPaused(paused));
  win.addEventListener("resize", () => { if (active) position(); });

  async function leave() {
    active = false; run++; headlineRun++;
    cancelAnimationFrame(frame);
    cancelAnimationFrame(revealAnimation);
    const r = reducedMotion.matches;
    await Promise.all(items.map(({ card, index, scatter, spin }) => {
      const from = card.style.transform;
      return settle(card.animate(
        r ? [{ opacity: 1 }, { opacity: 0 }] : [
          { transform: from, opacity: 1 },
          { transform: `${from} translate3d(${scatter * 180}px,40px,0) rotateZ(${spin * 0.1}deg)`, opacity: 1, offset: 0.15 },
          { transform: `${from} translate3d(${scatter * 1800}px,${-scene.clientHeight * 3}px,0) rotateZ(${spin * 3}deg)`, opacity: 0 },
        ],
        { duration: r ? 180 : 1500, delay: r ? 0 : index * 22, easing: "cubic-bezier(.55,0,.8,.4)", fill: "forwards" },
      ));
    }));
  }
  function resume() {
    reset();
    prepare(true);
    active = true; formed = headlineComplete = true; flightTime = 3600;
    scene.classList.add("moment-active", "text-ready", "for-ready");
    position();
    updateReady();
    wake();
  }
  return { prepare, start, reset, setPaused, leave, resume, canContinue };
}
