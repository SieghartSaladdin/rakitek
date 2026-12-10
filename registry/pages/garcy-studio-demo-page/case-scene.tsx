"use client";

import { useLayoutEffect, useRef, type KeyboardEvent } from "react";
import { GarcyCaseHero } from "@registry/sections/garcy-case-hero/component";
import { GarcyCaseBlocks, caseRevealer } from "@registry/sections/garcy-case-blocks/component";
import type { GarcyCaseLabels, GarcyDemoCase } from "./demo-cases";
import styles from "./styles.module.css";

interface CaseSceneProps {
  study: GarcyDemoCase;
  labels: GarcyCaseLabels;
  /** Where Back and "Back to projects" lead (the dome scene hash). */
  backHref: string;
  onClose: () => void;
}

/**
 * A project's case page. On entry the three hero blocks resolve out of a mosaic and rise into
 * place; the body reveals as it scrolls. Back, "Back to projects" and Escape return to the dome.
 */
export function CaseScene({ study, labels, backHref, onClose }: CaseSceneProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.scrollTop = 0;
    root.focus({ preventScroll: true });
    const heroBlocks = [...root.querySelectorAll<HTMLElement>(":scope > section:first-child > div > *")];
    heroBlocks.forEach((block) => (block.style.visibility = "hidden"));
    const revealer = caseRevealer();
    heroBlocks.forEach((block) => void revealer.reveal(block));
    return () => revealer.dispose();
  }, [study]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Escape" || event.defaultPrevented) return;
    event.preventDefault();
    onClose();
  };

  return (
    <div ref={rootRef} className={styles.case} role="region" aria-label={labels.region} tabIndex={-1} onKeyDown={onKeyDown}>
      <GarcyCaseHero {...study.hero} layout="page" backLabel={labels.back} backHref={backHref} showBack fixedBack />
      <GarcyCaseBlocks {...study.story} layout="page" ariaLabel={labels.story} creditsTitle={labels.credits} returnLabel={labels.returnLabel} returnHref={backHref} />
    </div>
  );
}
