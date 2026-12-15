"use client";

import { useRef } from "react";
import { notificationCard } from "./card";
import { DEMO_MESSAGES } from "./demo-messages";
import { $ } from "./dom";
import { NotificationList } from "./NotificationList";
import { useEngine } from "./scope";
import "./defaults.css";
import "./card.css";

export interface GarcyNotificationMessage {
  sender: string;
  text: string;
  avatarSrc: string;
}

export interface GarcyNotificationCardProps {
  /** Newest last: it sits in front, earlier ones tuck behind it (13.5 px steps, 5.5% smaller each). */
  messages?: GarcyNotificationMessage[];
  listLabel?: string;
  stackLabel?: string;
}

/** Phone-style frosted message notification built by the source's `notificationCard`, in its collapsed stack (copied from OpeningScene). Place it in a positioned parent. */
export function GarcyNotificationCard({ messages = DEMO_MESSAGES, listLabel = "Messages", stackLabel = "Notifications" }: GarcyNotificationCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEngine(ref, (stack) => {
    const list = $<HTMLOListElement>(".notification-list", stack);
    stack.dataset.ready = "true";
    const cards = messages.map((message) => {
      const image = Object.assign(new Image(), { alt: "", width: 192, height: 192, src: message.avatarSrc });
      return list.appendChild(notificationCard(message, image));
    });
    // Collapsed layout of the source stack (`layout()` in opening.ts).
    cards.forEach((card, index) => {
      const depth = cards.length - 1 - index;
      card.dataset.depth = String(depth);
      card.style.zIndex = String(10 - depth);
      card.style.transform = `translate3d(0, ${depth * 13.5}px, 0) scale(${1 - Math.min(depth, 3) * 0.055})`;
    });
    return () => list.replaceChildren();
  });
  return <NotificationList ref={ref} labels={{ stack: stackLabel, list: listLabel }} />;
}

export default GarcyNotificationCard;
