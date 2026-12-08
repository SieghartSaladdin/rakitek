"use client";

import { useState } from "react";
import { GarcyGlassButton } from "@registry/ui/garcy-glass-button/component";
import { SuccessMark } from "./success-mark";
import budgetStyles from "./budget.module.css";
import outcome from "./outcome.module.css";
import styles from "./steps.module.css";
import { fill, type GarcyContactCopy, type GarcyContactService } from "./types";

interface StepProps {
  copy: GarcyContactCopy;
  name: string;
}

export function Intro({ copy }: { copy: GarcyContactCopy }) {
  return (
    <p className={styles.intro}>
      {copy.intro}
      <br />
      <br />
      <strong>{copy.introStrong}</strong>
    </p>
  );
}

export function NextButton({ copy, label, disabled }: { copy: GarcyContactCopy; label: string; disabled?: boolean }) {
  return <GarcyGlassButton className={styles.next} label={label} tone="frost" icon="arrow-right" keyHint={copy.enterLabel} type="submit" disabled={disabled} />;
}

export function BackButton({ copy, onBack }: { copy: GarcyContactCopy; onBack: () => void }) {
  return <GarcyGlassButton className={styles.back} label={copy.backLabel} tone="ghost" icon="arrow-left" iconPosition="start" onClick={onBack} />;
}

export function ServiceStep({ copy, name, services, index, onPick }: StepProps & { services: GarcyContactService[]; index: number; onPick: (i: number) => void }) {
  const [hover, setHover] = useState(index);
  return (
    <>
      <h2 className={styles.question}>{fill(copy.serviceQuestion, { name })}</h2>
      <div className={styles.services} role="group" aria-label={copy.serviceGroupLabel}>
        <div className={styles.selection} aria-hidden="true" style={{ transform: `translateY(${hover * 38}px)` }} />
        {services.map((service, i) => (
          <button
            key={service.title}
            type="button"
            className={styles.service}
            aria-pressed={i === hover}
            data-autofocus={i === index ? "" : undefined}
            onPointerEnter={() => setHover(i)}
            onFocus={() => setHover(i)}
            onClick={() => onPick(i)}
          >
            <span className={styles.serviceTitle}>
              {service.title}
              <svg width="10.25" height="10.25" viewBox="0 0 10.25 10.25" fill="none" aria-hidden="true">
                <circle cx="5.13" cy="5.13" r="4.96" stroke="currentColor" strokeWidth=".34" />
                <path d="M2.29 5.13h5.4M5 2.35l2.78 2.78L5 7.9" stroke="currentColor" strokeWidth=".34" />
              </svg>
            </span>
            <span className={styles.serviceType}>
              {copy.serviceTypeLabel}
              <span className={styles.enter}>{copy.enterLabel}</span>
            </span>
          </button>
        ))}
      </div>
    </>
  );
}

export function BudgetStep({ copy, name, service, budget, onBudget }: StepProps & { service: GarcyContactService; budget: number; onBudget: (b: number) => void }) {
  const price = service.budgets[budget];
  return (
    <>
      <h2 className={styles.question}>{fill(copy.budgetQuestion, { name, service: service.title })}</h2>
      <div className={budgetStyles.budget} style={{ ["--budget" as string]: budget }}>
        <button className={budgetStyles.budgetPill} type="submit" aria-label={`${copy.continueWithLabel} ${price}`}>
          <span className={budgetStyles.price}>{price}</span>
          <span className={styles.enter}>{copy.enterLabel}</span>
        </button>
        <input
          name="budget"
          aria-label={copy.budgetLabel}
          type="range"
          min={0}
          max={2}
          step={1}
          value={budget}
          aria-valuetext={price}
          onChange={(e) => onBudget(Number(e.target.value))}
        />
      </div>
      <div className={budgetStyles.budgetLabels} aria-hidden="true">
        {service.budgets.map((b) => (
          <span key={b}>{b}</span>
        ))}
      </div>
    </>
  );
}

export function SuccessStep({ copy }: { copy: GarcyContactCopy }) {
  return (
    <div className={outcome.success} role="status">
      <SuccessMark />
      <p>
        {copy.successLines.map((line, i) => (
          <span key={line}>
            {i > 0 && <br />}
            {line}
          </span>
        ))}
      </p>
      <p className={outcome.closing}>{copy.successClosing}</p>
    </div>
  );
}
