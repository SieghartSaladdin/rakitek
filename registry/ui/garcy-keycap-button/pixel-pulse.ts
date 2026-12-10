"use client";

import { useEffect, useState, type RefObject } from "react";

/** Paint the control's own text and icons over a highlight fill at 2x. */
async function paintLit(el: HTMLElement, probe: HTMLCanvasElement, source: HTMLCanvasElement, r: DOMRect) {
  const paint = source.getContext("2d");
  if (!paint) return;
  const tone = getComputedStyle(probe);
  const ink = tone.borderTopColor;
  paint.fillStyle = tone.color;
  paint.fillRect(0, 0, source.width, source.height);
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    const parent = node.parentElement;
    const text = node.textContent?.trim();
    if (!parent || !text || parent.closest("svg")) continue;
    const s = getComputedStyle(parent);
    const range = document.createRange();
    range.selectNodeContents(node);
    const box = range.getBoundingClientRect();
    // Wrap the text so a zero-height marker measures the real alphabetic baseline, then unwrap.
    const wrap = document.createElement("span");
    const marker = document.createElement("span");
    wrap.style.cssText = "padding:0;margin:0;border:0";
    marker.style.cssText = "display:inline-block;width:0;height:0;padding:0;margin:0;border:0;vertical-align:baseline";
    node.before(wrap);
    wrap.append(node, marker);
    const baseline = marker.getBoundingClientRect().top;
    wrap.replaceWith(node);
    paint.font = `${s.fontStyle} ${s.fontWeight} ${parseFloat(s.fontSize) * 2}px ${s.fontFamily}`;
    paint.letterSpacing = s.letterSpacing === "normal" ? "0px" : `${parseFloat(s.letterSpacing) * 2}px`;
    paint.fillStyle = ink;
    paint.textBaseline = "alphabetic";
    const upper = s.textTransform === "uppercase" ? text.toUpperCase() : text;
    paint.fillText(upper, (box.left - r.left) * 2, (baseline - r.top) * 2);
  }
  for (const svg of el.querySelectorAll("svg")) {
    const box = svg.getBoundingClientRect();
    const clone = svg.cloneNode(true) as SVGSVGElement;
    clone.setAttribute("color", ink);
    clone.setAttribute("width", String(box.width));
    clone.setAttribute("height", String(box.height));
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(clone)], { type: "image/svg+xml" }));
    const img = new Image();
    img.src = url;
    try {
      await img.decode();
      paint.drawImage(img, (box.left - r.left) * 2, (box.top - r.top) * 2, box.width * 2, box.height * 2);
    } catch {
      /* icon not decodable */
    } finally {
      URL.revokeObjectURL(url);
    }
  }
}

/**
 * Hover/focus pulse: the control pixelates into its lit (highlight) state and back
 * to full resolution, then stays lit until the pointer leaves.
 */
export function usePixelPulse(
  target: RefObject<HTMLElement | null>,
  canvasRef: RefObject<HTMLCanvasElement | null>,
  enabled: boolean,
) {
  const [lit, setLit] = useState(false);
  const [pulsing, setPulsing] = useState(false);

  useEffect(() => {
    const el = target.current;
    const canvas = canvasRef.current;
    if (!el || !canvas || !enabled) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const source = document.createElement("canvas");
    const small = document.createElement("canvas");
    let frame = 0;
    let active = false;

    const stop = () => {
      active = false;
      cancelAnimationFrame(frame);
      setLit(false);
      setPulsing(false);
    };
    const start = async () => {
      if (active || (el as HTMLButtonElement).disabled) return;
      active = true;
      const r = el.getBoundingClientRect();
      if (!r.width) return;
      source.width = canvas.width = Math.ceil(r.width * 2);
      source.height = canvas.height = Math.ceil(r.height * 2);
      await paintLit(el, canvas, source, r);
      if (!active) return;
      setPulsing(true);
      const ctx = canvas.getContext("2d");
      const sample = small.getContext("2d");
      if (!ctx || !sample) return;
      const t0 = performance.now();
      const tick = (now: number) => {
        if (!active) return;
        const p = reduced.matches ? 1 : Math.min(1, (now - t0) / 650);
        const block = Math.max(1, Math.round(Math.sin(p * Math.PI) * 12));
        small.width = Math.ceil(source.width / block);
        small.height = Math.ceil(source.height / block);
        sample.drawImage(source, 0, 0, small.width, small.height);
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.globalAlpha = Math.min(1, p * 4);
        ctx.drawImage(small, 0, 0, canvas.width, canvas.height);
        if (p < 1) frame = requestAnimationFrame(tick);
        else {
          setLit(true);
          setPulsing(false);
        }
      };
      frame = requestAnimationFrame(tick);
    };
    const onEnter = () => void start();
    const onFocus = () => {
      if (el.matches(":focus-visible")) void start();
    };
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", stop);
    el.addEventListener("focus", onFocus);
    el.addEventListener("blur", stop);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", stop);
      el.removeEventListener("focus", onFocus);
      el.removeEventListener("blur", stop);
    };
  }, [target, canvasRef, enabled]);

  return { lit, pulsing };
}
