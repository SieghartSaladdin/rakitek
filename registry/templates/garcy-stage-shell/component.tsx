import type { ReactNode } from "react";
import styles from "./styles.module.css";

export interface GarcyStageShellProps {
  /** stage: one fixed rounded screen where scenes stack on top of each other; scroll: the rounded surface grows with the page. */
  mode?: "stage" | "scroll";
  /** Scenes or page sections. */
  children: ReactNode;
  /** Header, audio dock and other chrome laid over every scene. */
  chrome?: ReactNode;
  /** Dialogs (search, contact) rendered outside the clipped stage. */
  overlays?: ReactNode;
  mainId?: string;
  skipLinkLabel?: string;
  ariaLabel?: string;
}

export function GarcyStageShell({ mode = "stage", children, chrome, overlays, mainId = "content", skipLinkLabel = "Skip to content", ariaLabel }: GarcyStageShellProps) {
  return (
    <div className={`${styles.shell} ${mode === "stage" ? styles.modeStage : styles.modeScroll}`}>
      <a className={styles.skip} href={`#${mainId}`}>
        {skipLinkLabel}
      </a>
      <div className={styles.stage}>
        <main id={mainId} className={styles.scenes} aria-label={ariaLabel}>
          {children}
        </main>
        {chrome && <div className={styles.chrome}>{chrome}</div>}
      </div>
      {overlays}
    </div>
  );
}

export default GarcyStageShell;
