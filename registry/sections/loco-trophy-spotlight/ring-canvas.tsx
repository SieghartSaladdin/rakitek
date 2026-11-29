"use client";

import { useEffect, useRef } from "react";
import styles from "./styles.module.css";

export interface RingCanvasProps {
  monogram: string;
  topText: string;
  bottomText: string;
  ariaLabel: string;
}

export function RingCanvas({ monogram, topText, bottomText, ariaLabel }: RingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cs = getComputedStyle(canvas);
    const stageBg = cs.getPropertyValue("--rk-stage-bg").trim() || cs.getPropertyValue("--rk-fg").trim() || "rgb(0, 0, 0)";
    const goldLight = cs.getPropertyValue("--rk-gold").trim() || "rgb(243, 207, 138)";
    const goldDeep = cs.getPropertyValue("--rk-gold-deep").trim() || "rgb(156, 109, 44)";
    const lightInk = cs.getPropertyValue("--rk-bg").trim() || "rgb(255, 255, 255)";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let pointerX = 0;
    let pointerY = 0;

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    canvas.addEventListener("pointermove", onMove);

    const start = performance.now();
    const render = (now: number) => {
      const t = reduced ? 0 : (now - start) * 0.001;
      const w = (canvas.width = 440);
      const h = (canvas.height = 616);

      ctx.fillStyle = stageBg;
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.5 + pointerX * 8;
      const cy = h * 0.52 + Math.sin(t * 1.1) * 6 + pointerY * 6;
      const tilt = 0.52 + Math.sin(t * 0.7) * 0.06;

      const glow = ctx.createRadialGradient(cx, cy, 30, cx, cy, 190);
      glow.addColorStop(0, "rgba(216, 168, 91, 0.22)");
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.translate(cx, cy);

      const bandGrad = ctx.createLinearGradient(-130, 0, 130, 95);
      bandGrad.addColorStop(0, "rgb(75, 50, 20)");
      bandGrad.addColorStop(0.28, goldLight);
      bandGrad.addColorStop(0.55, goldDeep);
      bandGrad.addColorStop(0.82, goldLight);
      bandGrad.addColorStop(1, "rgb(59, 38, 13)");

      ctx.beginPath();
      ctx.ellipse(0, 26, 128, 72, 0, 0, Math.PI * 2);
      ctx.fillStyle = bandGrad;
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(0, 32, 92, 46, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgb(9, 8, 7)";
      ctx.fill();
      ctx.strokeStyle = "rgba(248, 220, 160, 0.55)";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(0, -18, 114, 114 * tilt, 0, 0, Math.PI * 2);
      const bezelGrad = ctx.createLinearGradient(-110, -80, 110, 50);
      bezelGrad.addColorStop(0, goldLight);
      bezelGrad.addColorStop(0.5, goldDeep);
      bezelGrad.addColorStop(1, goldLight);
      ctx.fillStyle = bezelGrad;
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(0, -20, 102, 102 * tilt, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgb(17, 16, 18)";
      ctx.fill();

      const gems = 28;
      for (let i = 0; i < gems; i++) {
        const a = (i / gems) * Math.PI * 2 + t * 0.25;
        const gx = Math.cos(a) * 66;
        const gy = -20 + Math.sin(a) * 66 * tilt;
        const sparkle = 0.55 + 0.45 * Math.sin(t * 3.5 + i);
        ctx.fillStyle = `rgba(255, 250, 240, ${sparkle.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(gx, gy, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.beginPath();
      ctx.ellipse(0, -20, 52, 52 * tilt, 0, 0, Math.PI * 2);
      const gemGrad = ctx.createRadialGradient(-12, -26, 4, 0, -20, 54);
      gemGrad.addColorStop(0, lightInk);
      gemGrad.addColorStop(0.45, "rgb(231, 222, 203)");
      gemGrad.addColorStop(0.8, "rgb(183, 170, 146)");
      gemGrad.addColorStop(1, "rgb(102, 88, 66)");
      ctx.fillStyle = gemGrad;
      ctx.fill();

      ctx.fillStyle = "rgba(55, 42, 22, 0.72)";
      ctx.font = "bold 20px Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(monogram, 0, -19);

      ctx.fillStyle = "rgba(232, 190, 118, 0.85)";
      ctx.font = "10px sans-serif";
      ctx.fillText(topText, 0, -64);
      ctx.fillText(bottomText, 0, 16);

      ctx.restore();
      if (!reduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener("pointermove", onMove);
    };
  }, [monogram, topText, bottomText]);

  return (
    <div className={styles.visual} aria-label={ariaLabel}>
      <canvas ref={canvasRef} className={styles.canvas} />
    </div>
  );
}
