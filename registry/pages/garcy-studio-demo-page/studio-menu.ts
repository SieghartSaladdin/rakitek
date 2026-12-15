import { MENU_PAGES, SEARCH, type MenuPage } from "./content";
import { $, $$, reducedMotion, settle } from "./dom";
import { pixelCard } from "./card-effects";
import { setupContact } from "./contact";
import { createFloppyStack } from "./floppy";
import { menuDisruption, pixelFloppy } from "./menu-effects";
import { resultRow, STUDIO_MENU_HTML } from "./menu-markup";
import { searchMenu } from "./menu-search";
import { scope, win } from "./scope";

type Options = { onToggle?: (open: boolean) => void; onNavigate?: (href: string) => boolean };

/** Ctrl/⌘ K studio search: glass window that grows from its trigger, results, floppy disk and contact. */
export function setupStudioMenu({ onToggle = () => {}, onNavigate }: Options = {}) {
  const contactModal = setupContact({ onToggle });
  const trigger = scope.root.querySelector<HTMLButtonElement>(".profile-button");
  if (!trigger) return { open() {}, close() {}, openContact: contactModal.open };
  const triggers = $$<HTMLButtonElement>(".profile-button,.search-shortcut");
  const apple = /Mac|iPhone|iPad|iPod/i.test(navigator.platform);
  const shortcut = scope.root.querySelector<HTMLButtonElement>(".search-shortcut");
  if (shortcut) {
    $(".shortcut-command", shortcut).hidden = !apple;
    $(".shortcut-control", shortcut).hidden = apple;
    shortcut.title = `Open studio search (${apple ? "⌘" : "Ctrl+"}K)`;
  }
  const reduced = reducedMotion(), stage = scope.root.querySelector<HTMLElement>(".stage");
  const dialog = document.createElement("dialog");
  dialog.className = "studio-menu";
  dialog.id = "studio-menu";
  dialog.setAttribute("aria-label", "Studio search and navigation");
  dialog.innerHTML = STUDIO_MENU_HTML;
  // Appended next to the component root, so the dialog is its own `@scope` root.
  dialog.setAttribute("data-rk-garcy", "");
  scope.root.append(dialog);
  // iOS keeps the layout viewport tall under the keyboard; follow the visual viewport.
  function fitKeyboard() {
    const view = window.visualViewport;
    dialog.style.setProperty("--menu-viewport-height", `${view?.height || innerHeight}px`);
    dialog.style.setProperty("--menu-viewport-top", `${view?.offsetTop || 0}px`);
    dialog.classList.toggle("keyboard-open", Boolean(view && innerHeight - view.height > 140));
  }
  window.visualViewport?.addEventListener("resize", fitKeyboard);
  window.visualViewport?.addEventListener("scroll", fitKeyboard);
  win.addEventListener("resize", fitKeyboard);
  const floppy = $(".menu-floppy", dialog), grip = $(".floppy-grip", dialog);
  dialog.append(floppy);
  const stack = createFloppyStack(dialog, floppy, reduced);
  const brand = scope.root.querySelector(".site-header>a")?.cloneNode(true) as HTMLElement | undefined;
  if (brand) { brand.className = "menu-brand"; dialog.append(brand); }
  const disruption = menuDisruption(stage, dialog, reduced), floppyPixels = pixelFloppy(floppy, reduced);
  triggers.forEach((b) => {
    b.disabled = false;
    b.setAttribute("aria-label", "Open studio search");
    b.setAttribute("aria-haspopup", "dialog");
    b.setAttribute("aria-controls", dialog.id);
    b.setAttribute("aria-expanded", "false");
    b.setAttribute("aria-keyshortcuts", `${apple ? "Meta" : "Control"}+k`);
  });
  const input = $<HTMLInputElement>("input", dialog), results = $(".menu-results", dialog), selection = $(".menu-selection", dialog);
  const status = $(".menu-status", dialog), disks = $(".menu-disks", dialog), contact = $(".menu-contact", dialog);
  const composition = $(".menu-composition", dialog), panel = $(".menu-window", dialog);
  let index: MenuPage[] = [], filter = "", active = 0, visible: MenuPage[] = [], timers: number[] = [];
  let previousFocus: HTMLElement | null = null, typing = false, openingAnimation: Animation | undefined;
  const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, reduced.matches ? 0 : ms));
  const setDisrupting = (on: boolean) => { dialog.classList.toggle("is-opening", on); stage?.classList.toggle("menu-disruption", on); };
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; input.placeholder = "Studio search"; setDisrupting(false); };
  async function load() {
    try {
      const response = await fetch(SEARCH.index);
      if (!response.ok) throw Error("Search unavailable");
      index = await response.json();
      if (dialog.open) render();
    } catch {
      status.textContent = "Project and journal search is temporarily unavailable.";
    }
  }
  function select(i: number) {
    active = Math.max(0, Math.min(i, visible.length - 1));
    const rows = $$(".menu-result", results);
    rows.forEach((row, n) => row.setAttribute("aria-selected", String(n === active)));
    const row = rows[active];
    selection.hidden = !row;
    if (row) {
      selection.style.transform = `translateY(${row.offsetTop}px)`;
      selection.style.height = `${row.offsetHeight}px`;
      input.setAttribute("aria-activedescendant", row.id);
    } else input.removeAttribute("aria-activedescendant");
  }
  function render() {
    const query = input.value.trim(), nextTyping = Boolean(query || filter);
    if (typing !== nextTyping) { typing = nextTyping; floppyPixels(typing); }
    dialog.classList.toggle("is-typing", typing);
    floppy.inert = typing;
    visible = searchMenu(query || filter ? [...MENU_PAGES, ...index] : MENU_PAGES, query, filter);
    results.querySelectorAll(".menu-result").forEach((n) => n.remove());
    visible.forEach((item, i) => {
      const row = resultRow(item, i);
      row.addEventListener("pointerenter", () => select(i));
      row.addEventListener("click", (event) => activate(event, item));
      results.append(row);
    });
    status.textContent = visible.length ? "" : "No matches. Try another word or filter.";
    select(0);
  }
  async function activate(event: MouseEvent | null, item: MenuPage) {
    if (event && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return;
    event?.preventDefault();
    if (dialog.classList.contains("is-navigating")) return;
    if (item.href === "#contact") { close(true); contactModal.open(); return; }
    dialog.classList.add("is-navigating");
    const effect = pixelCard(panel);
    await effect.prepare();
    const start = performance.now();
    let frame = 0;
    const pixels = (now: number) => { const p = Math.min(1, (now - start) / 900); effect.set(1 - p * 0.95); if (p < 1) frame = requestAnimationFrame(pixels); };
    if (!reduced.matches) frame = requestAnimationFrame(pixels);
    await settle(panel.animate([{ transform: "scale(1)" }, { transform: "scale(2.8)" }], { duration: reduced.matches ? 0 : 650, easing: "cubic-bezier(.65,0,.25,1)", fill: "forwards" }));
    const handled = onNavigate?.(item.href);
    if (!handled) { dialog.classList.add("is-leaving-page"); cancelAnimationFrame(frame); location.assign(item.href); return; }
    await settle(dialog.animate([{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(110%)", opacity: 0 }], { duration: reduced.matches ? 100 : 950, easing: "cubic-bezier(.76,0,.24,1)", fill: "forwards" }));
    cancelAnimationFrame(frame);
    panel.querySelector(".card-pixels")?.remove();
    panel.classList.remove("card-resolving");
    close(true);
    dialog.getAnimations().forEach((a) => a.cancel());
    panel.getAnimations().forEach((a) => a.cancel());
  }
  function expandFromButton() {
    openingAnimation?.cancel();
    if (reduced.matches) return;
    const origin = (previousFocus?.matches(".profile-button,.search-shortcut") ? previousFocus : shortcut || trigger)!.getBoundingClientRect();
    const target = panel.getBoundingClientRect();
    openingAnimation = panel.animate([
      { transform: `translate(${origin.x + origin.width / 2 - target.x - target.width / 2}px,${origin.y + origin.height / 2 - target.y - target.height / 2}px) scale(${origin.width / target.width},${origin.height / target.height})`, opacity: 0.35, borderRadius: "24px" },
      { transform: "translate(0,0) scale(1,1)", opacity: 1, borderRadius: "12px" },
    ], { duration: 650, easing: "cubic-bezier(.22,1,.36,1)" });
  }
  function open() {
    if (dialog.open) return;
    clearTimers();
    stack.leave();
    previousFocus = document.activeElement as HTMLElement | null;
    input.value = "";
    filter = "";
    dialog.className = "studio-menu";
    composition.inert = false;
    disks.hidden = contact.hidden = true;
    floppy.style.setProperty("--pull-y", "0px");
    grip.setAttribute("aria-label", "Drag to rotate floppy");
    $$("[data-filter]", dialog).forEach((b) => b.setAttribute("aria-pressed", "false"));
    render();
    dialog.showModal();
    fitKeyboard();
    expandFromButton();
    disruption.play();
    triggers.forEach((b) => b.setAttribute("aria-expanded", "true"));
    onToggle(true);
    stage?.classList.add("menu-underlay");
    setDisrupting(true);
    input.placeholder = "";
    input.focus();
    const text = "Studio search";
    for (let i = 1; i <= text.length; i++) later(() => { input.placeholder = text.slice(0, i); }, 180 + i * 45);
    later(() => setDisrupting(false), 850);
    if (!index.length) load();
  }
  function close(force: unknown = false) {
    if (!dialog.open || (dialog.classList.contains("is-navigating") && force !== true)) return;
    clearTimers();
    openingAnimation?.cancel();
    disruption.stop();
    dialog.close();
    triggers.forEach((b) => b.setAttribute("aria-expanded", "false"));
    stage?.classList.remove("menu-underlay");
    onToggle(false);
    previousFocus?.focus({ preventScroll: true });
  }
  function back() {
    clearTimers();
    stack.leave();
    composition.inert = false;
    dialog.classList.remove("is-ejected", "is-contact");
    disks.hidden = contact.hidden = true;
    grip.setAttribute("aria-label", "Drag to rotate floppy");
    input.focus();
  }
  dialog.addEventListener("keydown", (event) => event.stopPropagation());
  triggers.forEach((b) => b.addEventListener("click", open));
  $(".menu-close", dialog).addEventListener("click", () => close());
  dialog.addEventListener("cancel", (event) => { event.preventDefault(); close(); });
  input.addEventListener("input", render);
  $$("[data-filter]", dialog).forEach((button) => button.addEventListener("click", () => {
    filter = filter === button.dataset.filter ? "" : button.dataset.filter ?? "";
    $$("[data-filter]", dialog).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === filter)));
    render();
    input.focus();
  }));
  $(".menu-return", dialog).addEventListener("click", back);
  $(".menu-contact-back", dialog).addEventListener("click", back);
  let drag: { id: number; x: number; y: number; rx: number; ry: number } | null = null, rx = 0, ry = 0;
  grip.addEventListener("pointerdown", (e) => { if (e.button !== 0) return; drag = { id: e.pointerId, x: e.clientX, y: e.clientY, rx, ry }; grip.setPointerCapture(e.pointerId); floppy.classList.add("is-dragging"); });
  grip.addEventListener("pointermove", (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    rx = Math.max(-65, Math.min(65, drag.rx - (e.clientY - drag.y) * 0.3));
    ry = drag.ry + (e.clientX - drag.x) * 0.4;
    grip.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  const release = () => { drag = null; floppy.classList.remove("is-dragging"); };
  grip.addEventListener("pointerup", release);
  grip.addEventListener("pointercancel", release);
  // Ctrl/⌘ K toggles the search, unless another modal or the loader is active.
  win.addEventListener("keydown", (event) => {
    if (event.key.toLowerCase() !== "k" || event.altKey || event.shiftKey || !(apple ? event.metaKey && !event.ctrlKey : event.ctrlKey && !event.metaKey)) return;
    if (!dialog.open && (trigger.disabled || trigger.closest("[inert]") || document.querySelector("dialog[open]"))) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (event.repeat) return;
    if (dialog.open) close();
    else open();
  }, { capture: true });
  // Capture scene gestures so the screen behind the dialog stays still.
  for (const type of ["wheel", "touchstart", "touchmove", "touchend", "keydown"]) {
    win.addEventListener(type, (event) => {
      if (!dialog.open) return;
      const key = (event as KeyboardEvent).key;
      if (type === "keydown") {
        const ejected = dialog.classList.contains("is-ejected") || dialog.classList.contains("is-contact");
        if (key === "Escape") { event.preventDefault(); close(); }
        else if (!ejected && ["ArrowDown", "ArrowUp"].includes(key)) {
          event.preventDefault();
          select((active + (key === "ArrowDown" ? 1 : -1) + visible.length) % Math.max(1, visible.length));
          results.querySelector(`#studio-result-${active}`)?.scrollIntoView({ block: "nearest" });
        } else if (key === "Enter" && event.target === input && visible[active]) {
          event.preventDefault();
          results.querySelector<HTMLElement>(`#studio-result-${active}`)?.click();
        }
      }
      if (type !== "keydown" || !["Tab", "Enter", " "].includes(key) || event.target === input) event.stopImmediatePropagation();
    }, { capture: true, passive: false });
  }
  return { open, close, openContact: contactModal.open };
}
