"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./styles.module.css";

export interface LocoTeamMember {
  name: string;
  role: string;
}

export interface TeamCanvasProps {
  members: LocoTeamMember[];
  backdropImage?: string;
  ariaLabelPrefix: string;
  ariaLabelHint: string;
}

export function TeamCanvas({
  members,
  backdropImage,
  ariaLabelPrefix,
  ariaLabelHint,
}: TeamCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [memberIdx, setMemberIdx] = useState(0);
  const active = members[memberIdx % members.length] ?? { name: "Studio Member", role: "Creative" };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cs = getComputedStyle(canvas);
    const capColor = cs.getPropertyValue("--rk-highlight").trim() || "rgb(218, 56, 46)";
    const textColor = cs.getPropertyValue("--rk-accent-fg").trim() || "rgb(255, 255, 255)";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let pointerX = 0;

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointerX = ((e.clientX - r.left) / r.width - 0.5) * 2;
    };
    canvas.addEventListener("pointermove", onMove);

    const start = performance.now();
    const render = (now: number) => {
      const t = reduced ? 0 : (now - start) * 0.001;
      const w = (canvas.width = 440);
      const h = (canvas.height = 586);
      ctx.clearRect(0, 0, w, h);

      if (!backdropImage) {
        const bgGrad = ctx.createRadialGradient(w * 0.5, h * 0.35, 20, w * 0.5, h * 0.5, w * 0.85);
        bgGrad.addColorStop(0, "rgb(82, 82, 86)");
        bgGrad.addColorStop(0.55, "rgb(28, 28, 30)");
        bgGrad.addColorStop(1, "rgb(6, 6, 8)");
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);
      }

      const hue = (memberIdx * 37) % 360;
      const cx = w * 0.5 + Math.sin(t * 0.8) * 8 + pointerX * 16;
      const cy = h * 0.44 + Math.sin(t * 1.3) * 5;

      const suitGrad = ctx.createLinearGradient(cx - 110, cy + 40, cx + 110, h);
      suitGrad.addColorStop(0, `hsl(${hue}, 32%, 26%)`);
      suitGrad.addColorStop(1, `hsl(${hue}, 24%, 10%)`);
      ctx.fillStyle = suitGrad;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 165, 118, 145, 0, Math.PI, Math.PI * 2);
      ctx.lineTo(cx + 118, h);
      ctx.lineTo(cx - 118, h);
      ctx.closePath();
      ctx.fill();

      const skinGrad = ctx.createRadialGradient(cx - 16, cy - 28, 8, cx, cy, 78);
      skinGrad.addColorStop(0, "rgb(242, 204, 176)");
      skinGrad.addColorStop(1, "rgb(180, 124, 93)");
      ctx.fillStyle = skinGrad;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 58, 72, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = capColor;
      ctx.beginPath();
      ctx.ellipse(cx, cy - 38, 61, 40, -0.06 + pointerX * 0.05, Math.PI, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = textColor;
      ctx.font = "600 13px monospace";
      ctx.textAlign = "center";
      ctx.fillText(
        `#${String((memberIdx % members.length) + 1).padStart(2, "0")} / ${members.length}`,
        cx,
        cy + 118,
      );

      if (!reduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener("pointermove", onMove);
    };
  }, [backdropImage, memberIdx, members.length]);

  const advance = () => setMemberIdx((i) => (i + 1) % members.length);

  return (
    <div
      className={styles.visual}
      style={backdropImage ? { backgroundImage: `url('${backdropImage}')` } : undefined}
      onClick={advance}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          advance();
        }
      }}
      aria-label={`${ariaLabelPrefix}: ${active.name}, ${ariaLabelHint}`}
    >
      <canvas ref={canvasRef} className={styles.canvas} />
      <div className={styles.memberOverlay}>
        <span>{active.name}</span>
        <span>{active.role}</span>
      </div>
    </div>
  );
}
