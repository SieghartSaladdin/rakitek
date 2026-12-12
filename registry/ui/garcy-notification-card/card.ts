import { $, settle, type Motion } from "./dom";

export function notificationCard(message: { sender: string; text: string }, face: HTMLImageElement) {
  const card = document.createElement("li");
  card.className = "notification";
  card.innerHTML = '<div class="notification-glass"><div class="notification-content"><div class="portrait" aria-hidden="true"></div><div class="notification-copy"><div class="notification-meta"><span class="sender"></span><span class="timestamp">now</span></div><p class="message"></p></div></div></div>';
  $(".portrait", card).append(face);
  $(".sender", card).textContent = message.sender;
  $(".message", card).textContent = message.text;
  return card;
}
