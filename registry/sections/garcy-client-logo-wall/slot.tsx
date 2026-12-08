"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./styles.module.css";

export interface GarcyLogo {
  src: string;
  alt: string;
}

const ease = (t: number) => t * t * (3 - 2 * t);

/** One logo cell; when `logo` changes the old mark slides up and the new one rises in through a pixelated canvas. */
export function LogoSlot({ logo }: { logo: GarcyLogo }) {
  const [shown, setShown] = useState(logo);
  const [prev, setPrev] = useState<GarcyLogo | null>(null);
  const slotRef = useRef<HTMLDivElement | null>(null);
  const prevRef = useRef<HTMLImageElement | null>(null);
  const nextRef = useRef<HTMLImageElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (logo.src === shown.src) return;
    setPrev(shown);
    setShown(logo);
  }, [logo, shown]);

  useEffect(() => {
    const slot = slotRef.current, a = prevRef.current, b = nextRef.current, canvas = canvasRef.current;
    if (!prev || !slot || !a || !b || !canvas) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !slot.clientWidth) {
      setPrev(null);
      return;
    }
    let frame = 0;
    let cancelled = false;
    const run = () => {
      const ratio = 2, w = slot.clientWidth, h = slot.clientHeight;
      const buffer = document.createElement("canvas"), small = document.createElement("canvas");
      canvas.width = buffer.width = Math.ceil(w * ratio);
      canvas.height = buffer.height = Math.ceil(h * ratio);
      const ctx = canvas.getContext("2d"), paint = buffer.getContext("2d"), sample = small.getContext("2d");
      if (!ctx || !paint || !sample) return setPrev(null);
      const s = slot.getBoundingClientRect();
      const box = (img: HTMLImageElement) => {
        const r = img.getBoundingClientRect();
        return { x: (r.left - s.left) * ratio, y: (r.top - s.top) * ratio, w: r.width * ratio, h: r.height * ratio };
      };
      const ob = box(a), nb = box(b);
      const start = performance.now();
      const tick = (now: number) => {
        if (cancelled) return;
        const p = Math.min(1, (now - start) / 1000);
        if (p === 1) return setPrev(null);
        const m = ease(p), block = Math.max(1, Math.round(Math.sin(p * Math.PI) * 8));
        paint.clearRect(0, 0, buffer.width, buffer.height);
        paint.drawImage(a, ob.x, ob.y - m * h * ratio, ob.w, ob.h);
        paint.drawImage(b, nb.x, nb.y + (1 - m) * h * ratio, nb.w, nb.h);
        small.width = Math.max(1, Math.ceil(buffer.width / block));
        small.height = Math.max(1, Math.ceil(buffer.height / block));
        sample.drawImage(buffer, 0, 0, small.width, small.height);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(small, 0, 0, canvas.width, canvas.height);
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    Promise.allSettled([a.decode(), b.decode()]).then(() => !cancelled && run());
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [prev]);

  return (
    <div ref={slotRef} className={styles.slot} data-swapping={prev ? "" : undefined}>
      {prev && <img ref={prevRef} src={prev.src} alt="" aria-hidden="true" />}
      <img ref={nextRef} src={shown.src} alt={shown.alt} />
      {prev && <canvas ref={canvasRef} className={styles.pixels} aria-hidden="true" />}
    </div>
  );
}
