"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./styles.module.css";

const DEFAULT_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#@&*";

export interface LocoShuffleTextProps {
  id?: string;
  text: string;
  className?: string;
  glyphs?: string;
  stepIntervalMs?: number;
  disabled?: boolean;
}

export function LocoShuffleText({
  id,
  text,
  className,
  glyphs = DEFAULT_GLYPHS,
  stepIntervalMs = 28,
  disabled = false,
}: LocoShuffleTextProps) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setDisplay(text);
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, [text]);

  const triggerShuffle = useCallback(() => {
    if (disabled || !text) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
    }

    let step = 0;
    const totalSteps = Math.max(8, text.length);
    const pool = glyphs.length > 0 ? glyphs : DEFAULT_GLYPHS;
    timerRef.current = window.setInterval(() => {
      step += 1;
      const revealedCount = Math.floor((step / totalSteps) * text.length);
      const next = text
        .split("")
        .map((char, idx) => {
          if (char === " " || idx < revealedCount) return char;
          return pool[Math.floor(Math.random() * pool.length)];
        })
        .join("");

      setDisplay(next);
      if (step >= totalSteps) {
        if (timerRef.current !== null) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
        setDisplay(text);
      }
    }, stepIntervalMs);
  }, [disabled, glyphs, stepIntervalMs, text]);

  return (
    <span
      id={id}
      className={className ? `${styles.text} ${className}` : styles.text}
      onMouseEnter={triggerShuffle}
    >
      {display}
    </span>
  );
}
