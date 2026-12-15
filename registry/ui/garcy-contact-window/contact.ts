import { CONTACT, SERVICES } from "./content";
import { $, ctx2d, reducedMotion, settle, targetEl } from "./dom";
import { setupButtonPixels } from "./button-effects";
import { contactStepHtml, type ContactValues } from "./contact-steps";
import { menuDisruption } from "./menu-effects";
import { scope } from "./scope";

type Field = HTMLInputElement | HTMLTextAreaElement;

/** "Let’s talk": details → service → budget → note → success, morphing between steps. */
export function setupContact({ onToggle = (_open: boolean) => {} } = {}) {
  const dialog = document.createElement("dialog");
  dialog.className = "contact-modal studio-menu";
  dialog.setAttribute("aria-label", "Start a project");
  dialog.innerHTML = '<div class="menu-tv" aria-hidden="true"></div><button class="menu-close" aria-label="Close contact form"><span class="esc-key">esc</span></button><form class="contact-window menu-window" novalidate></form>';
  // Appended next to the component root, so the dialog is its own `@scope` root.
  dialog.setAttribute("data-rk-garcy", "");
  scope.root.append(dialog);
  const sheet = $<HTMLFormElement>("form", dialog), reduced = reducedMotion();
  const stage = scope.root.querySelector<HTMLElement>(".stage");
  const disruption = menuDisruption(stage, dialog, reduced);
  let openingTimer = 0, transitioning = false, step = 1, serviceIndex = 0, budget = 1, busy = false, animation = 0;
  let previous: HTMLElement | null = null, values: ContactValues = { name: "", email: "", note: "" }, submissionId = "";
  const field = (name: string) => sheet.elements.namedItem(name) as Field | null;
  const submit = () => sheet.querySelector<HTMLButtonElement>("[type=submit]");

  async function render() {
    if (transitioning) return;
    const morph = sheet.childElementCount > 0 && dialog.open && !reduced.matches;
    const oldHeight = sheet.getBoundingClientRect().height;
    if (morph) {
      transitioning = true;
      sheet.inert = true;
      await settle(sheet.animate([{ opacity: 1 }, { opacity: 0, translate: "0 -8px" }], { duration: 140, easing: "ease-in", fill: "forwards" }));
    }
    sheet.getAnimations().forEach((a) => a.cancel());
    cancelAnimationFrame(animation);
    sheet.innerHTML = contactStepHtml(step, values, serviceIndex, budget);
    sheet.dataset.step = String(step);
    sheet.querySelector(".contact-back")?.addEventListener("click", () => { save(); step--; render(); });
    sheet.querySelectorAll<HTMLElement>("[data-service]").forEach((b) => {
      const i = Number(b.dataset.service);
      b.addEventListener("click", () => { serviceIndex = i; budget = 1; step = 3; render(); });
      b.addEventListener("pointerenter", () => selectService(i));
      b.addEventListener("focus", () => selectService(i));
    });
    if (step === 2) selectService(serviceIndex);
    if (step === 3) setupBudget();
    sheet.querySelectorAll("input").forEach((i) => i.addEventListener("input", validate));
    validate();
    setupButtonPixels(reduced);
    const target = sheet.querySelector<HTMLElement>(step === 2 ? `[data-service="${serviceIndex}"]` : "input:not(.contact-trap),textarea");
    target?.focus({ preventScroll: true });
    if (morph) {
      const newHeight = sheet.getBoundingClientRect().height;
      await settle(sheet.animate([{ height: oldHeight + "px", opacity: 0, translate: "0 8px" }, { height: newHeight + "px", opacity: 1, translate: "0 0" }], { duration: 360, easing: "cubic-bezier(.22,1,.36,1)" }));
    }
    sheet.inert = false;
    transitioning = false;
    target?.focus({ preventScroll: true });
    if (step === 5) animateCheck();
  }
  function setupBudget() {
    const budgets = () => SERVICES[serviceIndex].budgets;
    const range = $<HTMLInputElement>("[name=budget]", sheet), pill = $<HTMLButtonElement>(".budget-selection", sheet);
    range.addEventListener("input", () => {
      budget = Number(range.value);
      $(".budget-control", sheet).style.setProperty("--budget", String(budget));
      $(".budget-price", sheet).textContent = budgets()[budget];
      pill.setAttribute("aria-label", "Continue with " + budgets()[budget]);
      range.setAttribute("aria-valuetext", budgets()[budget]);
    });
    let startX = 0, dragged = false, down = false;
    pill.addEventListener("pointerdown", (e) => { startX = e.clientX; dragged = false; down = true; pill.setPointerCapture(e.pointerId); });
    pill.addEventListener("pointermove", (e) => {
      if (!down) return;
      if (Math.abs(e.clientX - startX) > 6) dragged = true;
      if (!dragged) return;
      const box = (pill.parentElement as HTMLElement).getBoundingClientRect(), width = pill.offsetWidth;
      range.value = String(Math.max(0, Math.min(2, Math.round(((e.clientX - box.left - width / 2) / (box.width - width)) * 2))));
      range.dispatchEvent(new Event("input", { bubbles: true }));
    });
    pill.addEventListener("pointerup", () => { down = false; });
    pill.addEventListener("pointercancel", () => { down = false; dragged = true; });
    pill.addEventListener("click", (e) => { if (dragged) { e.preventDefault(); dragged = false; } });
  }
  function selectService(index: number) {
    serviceIndex = index;
    const rows = [...sheet.querySelectorAll<HTMLElement>("[data-service]")];
    const selection = sheet.querySelector<HTMLElement>(".contact-services .menu-selection");
    rows.forEach((row, i) => { row.setAttribute("aria-selected", String(i === index)); row.setAttribute("aria-pressed", String(i === index)); });
    const row = rows[index];
    if (row && selection) { selection.style.transform = `translateY(${row.offsetTop}px)`; selection.style.height = row.offsetHeight + "px"; }
  }
  function animateCheck() {
    const mark = $(".success-mark", sheet), canvas = $<HTMLCanvasElement>("canvas", mark);
    const source = document.createElement("canvas"), small = document.createElement("canvas");
    source.width = source.height = 64;
    const ink = ctx2d(source), paint = ctx2d(canvas);
    Object.assign(ink, { strokeStyle: "#dadada", lineWidth: 3, lineCap: "round", lineJoin: "round" });
    ink.beginPath(); ink.moveTo(13, 33); ink.lineTo(26, 45); ink.lineTo(51, 18); ink.stroke();
    const start = performance.now();
    function tick(now: number) {
      const p = reduced.matches ? 1 : Math.min(1, (now - start) / 850), cells = Math.round(5 + 59 * p * p);
      small.width = small.height = cells;
      ctx2d(small).drawImage(source, 0, 0, cells, cells);
      paint.clearRect(0, 0, 64, 64);
      paint.imageSmoothingEnabled = false;
      paint.globalAlpha = Math.min(1, p * 4);
      paint.drawImage(small, 0, 0, 64, 64);
      if (p < 1) animation = requestAnimationFrame(tick);
      else mark.classList.add("is-resolved");
    }
    animation = requestAnimationFrame(tick);
  }
  function save() {
    for (const key of ["name", "email", "note"] as const) { const el = field(key); if (el) values[key] = el.value.trim(); }
  }
  function validate() {
    if (step !== 1) return;
    const email = field("email") as HTMLInputElement, name = field("name") as HTMLInputElement, button = submit();
    email.setCustomValidity(!email.value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? "" : "Enter a complete email address, such as name@company.com.");
    if (button) button.disabled = !name.value.trim() || !email.validity.valid || !email.value;
  }
  async function send() {
    busy = true;
    const button = submit();
    if (button) button.disabled = true;
    sheet.setAttribute("aria-busy", "true");
    try {
      const response = await CONTACT.post("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, service: SERVICES[serviceIndex].path, budget: SERVICES[serviceIndex].budgets[budget], website: field("contact_website_check")?.value ?? "", id: submissionId }),
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) {
        const failure = await response.json().catch(() => ({}));
        throw new Error(failure.error || CONTACT.error);
      }
      step = 5;
      await render();
    } catch (error) {
      const message = sheet.querySelector(".contact-error");
      if (message) message.textContent = (error as Error).message;
      if (button) button.disabled = false;
    } finally {
      busy = false;
      sheet.removeAttribute("aria-busy");
    }
  }
  async function advance() {
    if (busy || transitioning) return;
    save();
    if (step === 1) { validate(); if (submit()?.disabled) return; step = 2; render(); }
    else if (step === 2) { budget = 1; step = 3; render(); }
    else if (step === 3) { step = 4; render(); }
    else if (step === 4) await send();
  }
  sheet.addEventListener("submit", (e) => { e.preventDefault(); advance(); });
  dialog.addEventListener("keydown", (e) => {
    e.stopPropagation();
    const tag = (e.target as Element).tagName;
    if (step === 2 && ["ArrowDown", "ArrowUp"].includes(e.key)) {
      e.preventDefault();
      serviceIndex = (serviceIndex + (e.key === "ArrowDown" ? 1 : -1) + SERVICES.length) % SERVICES.length;
      selectService(serviceIndex);
      sheet.querySelector<HTMLElement>(`[data-service="${serviceIndex}"]`)?.focus();
    } else if (e.key === "Enter" && !["TEXTAREA", "BUTTON", "A"].includes(tag)) { e.preventDefault(); advance(); }
  });
  function fit() {
    const v = window.visualViewport;
    dialog.style.setProperty("--contact-top", `${v?.offsetTop || 0}px`);
    dialog.style.setProperty("--contact-height", `${v?.height || innerHeight}px`);
  }
  window.visualViewport?.addEventListener("resize", fit);
  window.visualViewport?.addEventListener("scroll", fit);
  const setOpening = (on: boolean) => { dialog.classList.toggle("is-opening", on); stage?.classList.toggle("menu-disruption", on); };
  function open() {
    if (dialog.open) return;
    previous = document.activeElement as HTMLElement | null;
    if (step === 5) { step = 1; values = { name: "", email: "", note: "" }; }
    submissionId = crypto.randomUUID();
    dialog.showModal();
    onToggle(true);
    stage?.classList.add("menu-underlay");
    fit();
    render();
    disruption.play();
    setOpening(true);
    clearTimeout(openingTimer);
    openingTimer = window.setTimeout(() => setOpening(false), reduced.matches ? 0 : 850);
  }
  function close() {
    if (busy) return;
    save();
    clearTimeout(openingTimer);
    cancelAnimationFrame(animation);
    disruption.stop();
    setOpening(false);
    dialog.close();
    onToggle(false);
    stage?.classList.remove("menu-underlay");
    previous?.focus({ preventScroll: true });
  }
  let outside = false;
  dialog.addEventListener("pointerdown", (e) => { outside = targetEl(e) === dialog; });
  dialog.addEventListener("click", (e) => { if (outside && targetEl(e) === dialog) close(); outside = false; });
  $(".menu-close", dialog).addEventListener("click", close);
  dialog.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
  scope.root.querySelectorAll<HTMLButtonElement>(".contact,[data-contact]").forEach((b) => {
    b.disabled = false;
    if (b.classList.contains("contact")) b.setAttribute("aria-label", CONTACT.label);
    b.addEventListener("click", (e) => { e.preventDefault(); open(); });
  });
  return { open, close };
}
