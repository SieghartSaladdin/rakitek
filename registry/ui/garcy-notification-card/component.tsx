"use client";

import { useRef } from "react";
import { notificationCard } from "./card";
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
}

const face = (id: string) => `https://images.unsplash.com/${id}?w=192&h=192&q=80&auto=format&fit=crop`;
const MESSAGES: GarcyNotificationMessage[] = [
  { sender: "A familiar stranger", text: "Hey, who made your brand?", avatarSrc: face("photo-1544005313-94ddf0286df2") },
  { sender: "The one who left you on read", text: "Your site is great. Which studio is that?", avatarSrc: face("photo-1506794778202-cad84cf45f1d") },
  { sender: "Your old boss", text: "A friend recommended your site to me.", avatarSrc: face("photo-1438761681033-6461ffad8d80") },
  { sender: "The one who said no", text: "A friend just sent me your site.", avatarSrc: face("photo-1500648767791-00dcc994a43e") },
];

/** Phone-style frosted message notification built by the source's `notificationCard`, in its collapsed stack. Place it in a positioned parent. */
function GarcyNotificationCardMarkup({ messages = MESSAGES, listLabel = "Messages" }: GarcyNotificationCardProps) {
  const ref = useRef<HTMLOListElement>(null);
  useEngine(ref, (list) => {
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
  return (
    <div className="notifications" data-ready="true">
      <ol ref={ref} className="notification-list" aria-label={listLabel} />
    </div>
  );
}

/** Root of the copied stylesheet's `@scope ([data-garcy])`: the source CSS applies inside it under every style. */
export function GarcyNotificationCard(props: GarcyNotificationCardProps) {
  return (
    <div data-garcy="" style={{ display: "contents" }}>
      <GarcyNotificationCardMarkup {...props} />
    </div>
  );
}

export default GarcyNotificationCard;
