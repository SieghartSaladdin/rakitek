"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./styles.module.css";

export interface LocoHeaderScrollState {
  overHero: boolean;
  hiddenOnScroll: boolean;
}

export interface LocoEditorialShellProps {
  id?: string;
  header?: ReactNode;
  renderHeader?: (state: LocoHeaderScrollState) => ReactNode;
  hero?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  skipLinkLabel?: string;
  mainId?: string;
  className?: string;
}

export function LocoEditorialShell({
  id,
  header,
  renderHeader,
  hero,
  children,
  footer,
  skipLinkLabel = "Skip to main content",
  mainId = "main",
  className,
}: LocoEditorialShellProps) {
  const heroWrapRef = useRef<HTMLDivElement | null>(null);
  const [scrollState, setScrollState] = useState<LocoHeaderScrollState>({
    overHero: Boolean(hero),
    hiddenOnScroll: false,
  });

  useEffect(() => {
    let lastY = window.scrollY;
    let rafId = 0;

    const update = () => {
      const y = window.scrollY;
      const heroHeight = heroWrapRef.current?.offsetHeight ?? 0;
      const overHero = Boolean(hero) && y < Math.max(0, heroHeight - 40);
      const hiddenOnScroll = y > 120 && y > lastY + 4;
      lastY = y;
      setScrollState((prev) =>
        prev.overHero === overHero && prev.hiddenOnScroll === hiddenOnScroll
          ? prev
          : { overHero, hiddenOnScroll },
      );
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [hero]);

  return (
    <div
      id={id}
      className={className ? `${styles.shell} ${className}` : styles.shell}
      data-rk-template="loco-editorial-shell"
    >
      <a className={styles.skipLink} href={`#${mainId}`}>
        {skipLinkLabel}
      </a>
      {renderHeader ? renderHeader(scrollState) : header}
      <main id={mainId} className={styles.main} tabIndex={-1}>
        {hero && <div ref={heroWrapRef}>{hero}</div>}
        {children}
      </main>
      {footer}
    </div>
  );
}
