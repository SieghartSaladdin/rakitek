"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { screenRaster } from "@registry/ui/garcy-command-palette/component";
import { GarcyGlassButton } from "@registry/ui/garcy-glass-button/component";
import { GarcyKeycapButton } from "@registry/ui/garcy-keycap-button/component";
import { BackButton, BudgetStep, Intro, NextButton, ServiceStep, SuccessStep } from "./steps";
import shell from "./styles.module.css";
import outcome from "./outcome.module.css";
import styles from "./steps.module.css";
import { DEFAULT_COPY, type GarcyContactCopy, type GarcyContactService, type GarcyContactValues } from "./types";

export type { GarcyContactCopy, GarcyContactService, GarcyContactValues };

export interface GarcyContactWindowProps {
  open: boolean;
  onClose: () => void;
  services: GarcyContactService[];
  /** Resolve to show the success step; throw an Error to show its message. */
  onSubmit?: (values: GarcyContactValues) => Promise<void>;
  bookCallHref?: string;
  showBookCall?: boolean;
  copy?: Partial<GarcyContactCopy>;
  dialogLabel?: string;
  closeLabel?: string;
  escLabel?: string;
  /** Step to show when opened (1 details, 2 service, 3 budget, 4 note, 5 sent). */
  initialStep?: 1 | 2 | 3 | 4 | 5;
  /** Selector of the screen re-rastered behind the opening dialog. */
  rasterSelector?: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function GarcyContactWindow({
  open,
  onClose,
  services,
  onSubmit = async () => undefined,
  bookCallHref = "#book-a-call",
  showBookCall = true,
  copy: copyOverride,
  dialogLabel = "Start a project",
  closeLabel = "Close contact form",
  escLabel = "esc",
  initialStep = 1,
  rasterSelector = "main",
}: GarcyContactWindowProps) {
  const copy = { ...DEFAULT_COPY, ...copyOverride };
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);
  const rasterRef = useRef<HTMLCanvasElement | null>(null);
  const morphRef = useRef<number | null>(null);
  const [step, setStep] = useState<number>(initialStep);
  const [values, setValues] = useState({ name: "", email: "", note: "" });
  const [serviceIndex, setServiceIndex] = useState(0);
  const [budget, setBudget] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [opening, setOpening] = useState(false);
  const valid = values.name.trim() !== "" && EMAIL.test(values.email.trim());
  const service = services[serviceIndex] ?? services[0];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      if (step === 5) setStep(1);
      dialog.showModal();
      const raster = rasterRef.current;
      const stopRaster = raster ? screenRaster(document.querySelector<HTMLElement>(rasterSelector), raster, getComputedStyle(raster).color) : () => undefined;
      setOpening(true);
      const t = window.setTimeout(() => setOpening(false), 850);
      return () => {
        window.clearTimeout(t);
        stopRaster();
      };
    }
    if (!open && dialog.open) dialog.close();
  }, [open, step, rasterSelector]);

  // Morph between steps: the new step grows from the old height while fading up (360ms).
  useEffect(() => {
    const form = formRef.current;
    if (!form || !open) return;
    form.querySelector<HTMLElement>("[data-autofocus], input:not([tabindex='-1']), textarea")?.focus({ preventScroll: true });
    const from = morphRef.current;
    morphRef.current = null;
    form.inert = false;
    form.getAnimations().forEach((a) => a.cancel());
    if (from === null || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const to = form.getBoundingClientRect().height;
    form.animate([{ height: `${from}px`, opacity: 0, translate: "0 8px" }, { height: `${to}px`, opacity: 1, translate: "0 0" }], { duration: 360, easing: "cubic-bezier(.22,1,.36,1)" });
  }, [step, open]);

  /** The current step fades up and out (140ms) before the next one renders. */
  const go = async (next: number) => {
    const form = formRef.current;
    if (!form || morphRef.current !== null || matchMedia("(prefers-reduced-motion: reduce)").matches) return setStep(next);
    morphRef.current = form.getBoundingClientRect().height;
    form.inert = true;
    const out = form.animate([{ opacity: 1 }, { opacity: 0, translate: "0 -8px" }], { duration: 140, easing: "ease-in", fill: "forwards" });
    await out.finished.catch(() => undefined);
    setStep(next);
  };
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (step === 1 && valid) go(2);
    else if (step === 2) go(3);
    else if (step === 3) go(4);
    else if (step === 4) {
      setBusy(true);
      setError("");
      try {
        await onSubmit({ ...values, service: service.title, budget: service.budgets[budget] });
        go(5);
      } catch (err) {
        setError(err instanceof Error && err.message ? err.message : copy.errorFallback);
      } finally {
        setBusy(false);
      }
    }
  };
  const field = (key: "name" | "email" | "note") => ({
    value: values[key],
    onChange: (e: { target: { value: string } }) => setValues((v) => ({ ...v, [key]: e.target.value })),
  });

  return (
    <dialog
      ref={dialogRef}
      className={[shell.dialog, opening ? shell.opening : ""].filter(Boolean).join(" ")}
      aria-label={dialogLabel}
      onKeyDown={(e) => {
        // Enter advances from any field (not from the note, a button or a link), like the native form submit.
        const tag = (e.target as Element).tagName;
        if (e.key !== "Enter" || ["TEXTAREA", "BUTTON", "A"].includes(tag)) return;
        e.preventDefault();
        formRef.current?.requestSubmit();
      }}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={() => open && onClose()}
    >
      <canvas ref={rasterRef} className={shell.raster} aria-hidden="true" />
      <div className={shell.tv} aria-hidden="true" />
      <div className={shell.close}>
        <GarcyKeycapButton variant="escape" keyLabel={escLabel} ariaLabel={closeLabel} onClick={onClose} />
      </div>
      <form ref={formRef} className={shell.window} data-step={step} noValidate onSubmit={submit} aria-busy={busy || undefined}>
        {step > 1 && step < 5 && <BackButton copy={copy} onBack={() => go(step - 1)} />}
        {step === 1 && (
          <>
            <Intro copy={copy} />
            <div className={styles.label}>
              {copy.detailsLabel} <span>{copy.mandatoryLabel}</span>
            </div>
            <div className={styles.fields}>
              <label className={styles.field}>
                <svg width="21" height="19.98" viewBox="0 0 21 19.98" fill="none" aria-hidden="true">
                  <circle cx="7.5" cy="4.09" r="3.75" stroke="currentColor" strokeWidth=".68" />
                  <path d="M.34 19.64v-2.72a7.16 7.16 0 0 1 14.32 0v2.72zM12.1 7.8l3.6 3.6 5.05-5.05" stroke="currentColor" strokeWidth=".68" />
                </svg>
                <input placeholder={copy.namePlaceholder} name="name" aria-label={copy.nameLabel} autoComplete="given-name" required maxLength={100} {...field("name")} />
              </label>
              <label className={styles.field}>
                <svg width="19.71" height="18.62" viewBox="0 0 19.71 18.62" fill="none" aria-hidden="true">
                  <path d="M.31 5.87 9.85.36l9.55 5.51v12.44H.31zM.31 6.1l9.54 5.5 9.55-5.5" stroke="currentColor" strokeWidth=".62" />
                </svg>
                <input placeholder={copy.emailPlaceholder} name="email" aria-label={copy.emailLabel} type="email" autoComplete="email" required maxLength={254} {...field("email")} />
              </label>
            </div>
            <div className={styles.actions}>
              {showBookCall ? <GarcyGlassButton label={copy.bookCallLabel} tone="ghost" icon="calendar" href={bookCallHref} target="_blank" /> : <span />}
              <NextButton copy={copy} label={copy.continueLabel} disabled={!valid} />
            </div>
          </>
        )}
        {step === 2 && <ServiceStep copy={copy} name={values.name} services={services} index={serviceIndex} onPick={(i) => { setServiceIndex(i); setBudget(1); go(3); }} />}
        {step === 3 && <BudgetStep copy={copy} name={values.name} service={service} budget={budget} onBudget={setBudget} />}
        {step === 4 && (
          <>
            <Intro copy={copy} />
            <label className={styles.label} htmlFor="garcy-contact-note">
              {copy.noteLabel} <span>{copy.optionalLabel}</span>
            </label>
            <textarea id="garcy-contact-note" name="note" className={outcome.note} maxLength={10000} placeholder={copy.notePlaceholder} {...field("note")} />
            <p className={outcome.error} role="alert">
              {error}
            </p>
            <div className={styles.actions}>
              <span />
              <NextButton copy={copy} label={copy.sendLabel} disabled={busy} />
            </div>
          </>
        )}
        {step === 5 && <SuccessStep copy={copy} />}
      </form>
    </dialog>
  );
}

export default GarcyContactWindow;
