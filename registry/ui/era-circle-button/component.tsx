"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./styles.module.css";

export interface EraCircleButtonProps {
  id?: string;
  label?: string;
  href?: string;
  ariaLabel?: string;
  tone?: "on-color" | "on-light" | "on-dark";
  magneticStrength?: number;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  className?: string;
}

export function EraCircleButton({
  id,
  label = "View available residences",
  href = "#residences",
  ariaLabel,
  tone = "on-color",
  magneticStrength = 25,
  onClick,
  className = "",
}: EraCircleButtonProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const arc1Ref = useRef<SVGCircleElement | null>(null);
  const arc2Ref = useRef<SVGCircleElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const inner = innerRef.current;
    const arcs = [arc1Ref.current, arc2Ref.current].filter(Boolean) as SVGCircleElement[];
    if (!root || arcs.length === 0) return;

    const circumference = 2 * Math.PI * 103.5;
    gsap.set(arcs, { strokeDasharray: `${0.0417 * circumference} ${circumference}` });

    const arcTl = gsap.timeline({ paused: true }).to(arcs, {
      strokeDasharray: `${circumference / 2} ${circumference}`,
      duration: 0.75,
      ease: "power3.inOut",
    });

    const onEnter = () => {
      arcTl.play();
      if (window.innerWidth >= 992) {
        gsap.killTweensOf(root);
        if (inner) gsap.killTweensOf(inner);
      }
    };

    const onMove = (e: MouseEvent) => {
      if (window.innerWidth < 992) return;
      const rect = root.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / (root.offsetWidth || 1) - 0.5;
      const relY = (e.clientY - rect.top) / (root.offsetHeight || 1) - 0.5;
      gsap.to(root, {
        x: `${relX * (magneticStrength / 16)}em`,
        y: `${relY * (magneticStrength / 16)}em`,
        force3D: true,
        ease: "power4.out",
        duration: 1.6,
      });
      if (inner) {
        gsap.to(inner, {
          x: `${relX * (magneticStrength / 16)}em`,
          y: `${relY * (magneticStrength / 16)}em`,
          force3D: true,
          ease: "power4.out",
          duration: 2,
        });
      }
    };

    const onLeave = () => {
      arcTl.reverse();
      if (window.innerWidth >= 992) {
        gsap.to(root, {
          x: 0,
          y: 0,
          clearProps: "transform",
          ease: "elastic.out(1, 0.3)",
          duration: 1.6,
        });
        if (inner) {
          gsap.to(inner, {
            x: 0,
            y: 0,
            clearProps: "transform",
            ease: "elastic.out(1, 0.3)",
            duration: 1.6,
          });
        }
      }
    };

    root.addEventListener("mouseenter", onEnter);
    root.addEventListener("mousemove", onMove);
    root.addEventListener("mouseleave", onLeave);

    return () => {
      root.removeEventListener("mouseenter", onEnter);
      root.removeEventListener("mousemove", onMove);
      root.removeEventListener("mouseleave", onLeave);
      arcTl.kill();
    };
  }, [magneticStrength]);

  const toneClass =
    tone === "on-color"
      ? styles.toneOnColor
      : tone === "on-dark"
        ? styles.toneOnDark
        : styles.toneOnLight;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) {
      e.preventDefault();
      onClick(e);
    }
  };

  return (
    <div id={id} ref={rootRef} className={`${styles.button} ${toneClass} ${className}`.trim()}>
      <div ref={innerRef} className={styles.labelWrap}>
        <span className={styles.labelTrack}>
          <span className={`${styles.labelText} ${styles.labelPrimary}`}>{label}</span>
          <span aria-hidden="true" className={`${styles.labelText} ${styles.labelSecondary}`}>
            {label}
          </span>
        </span>
      </div>
      <svg className={styles.bg} viewBox="0 0 208 208" width="100%" height="100%" aria-hidden="true">
        <circle
          ref={arc1Ref}
          cx="104"
          cy="104"
          r="103.5"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
          transform="rotate(-150 104 104)"
        />
        <circle
          ref={arc2Ref}
          cx="104"
          cy="104"
          r="103.5"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
          transform="rotate(30 104 104)"
        />
        <circle
          className={styles.ringBase}
          cx="104"
          cy="104"
          r="103.5"
          strokeWidth="1"
          fill="none"
        />
      </svg>
      <a
        href={href}
        aria-label={ariaLabel ?? label}
        className={styles.overlayLink}
        onClick={handleClick}
      />
    </div>
  );
}
