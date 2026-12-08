"use client";

import { forwardRef, type CSSProperties } from "react";
import styles from "./styles.module.css";

export interface GarcyNotificationCardProps {
  sender: string;
  message: string;
  timestamp?: string;
  avatarSrc?: string;
  avatarAlt?: string;
  /** 0 is the front card; deeper cards turn into darker, empty glass slabs. */
  depth?: number;
  /** Fanned-out stacks show every card's content regardless of depth. */
  expanded?: boolean;
  as?: "li" | "div";
  style?: CSSProperties;
  className?: string;
}

export const GarcyNotificationCard = forwardRef<HTMLElement, GarcyNotificationCardProps>(function GarcyNotificationCard(
  { sender, message, timestamp = "now", avatarSrc, avatarAlt = "", depth = 0, expanded = false, as = "div", style, className },
  ref,
) {
  const Tag = as;
  const classes = [styles.card, depth > 0 && !expanded ? styles.behind : "", className ?? ""].filter(Boolean).join(" ");
  return (
    <Tag ref={ref as never} className={classes} style={style} data-depth={depth}>
      <div className={styles.glass}>
        <div className={styles.content}>
          <div className={styles.portrait} aria-hidden="true">
            {avatarSrc && <img src={avatarSrc} alt={avatarAlt} width={192} height={192} decoding="async" />}
          </div>
          <div className={styles.copy}>
            <div className={styles.meta}>
              <span className={styles.sender}>{sender}</span>
              <span className={styles.timestamp}>{timestamp}</span>
            </div>
            <p className={styles.message}>{message}</p>
          </div>
        </div>
      </div>
    </Tag>
  );
});

export default GarcyNotificationCard;
