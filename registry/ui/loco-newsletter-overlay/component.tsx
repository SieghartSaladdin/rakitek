"use client";

import { useState, type FormEvent } from "react";
import styles from "./styles.module.css";

export interface LocoNewsletterOverlayProps {
  id?: string;
  isOpen: boolean;
  onClose?: () => void;
  onSubmitEmail?: (email: string) => void;
  closeLabel?: string;
  promptLines?: [string, string];
  placeholder?: string;
  inputAriaLabel?: string;
  submitLabel?: string;
  submitIcon?: string;
  invalidEmailMessage?: string;
  successMessage?: string;
  inline?: boolean;
}

export function LocoNewsletterOverlay({
  id = "newsletter-modal",
  isOpen,
  onClose,
  onSubmitEmail,
  closeLabel = "× Close",
  promptLines = ["Give an email,", "get the newsletter"],
  placeholder = "name@email.com",
  inputAriaLabel = "Email address",
  submitLabel = "Subscribe",
  submitIcon = "→",
  invalidEmailMessage = "Please enter a valid email address.",
  successMessage = "Check your email to confirm your subscription. Thanks.",
  inline = false,
}: LocoNewsletterOverlayProps) {
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes("@")) {
      setFeedback(invalidEmailMessage);
      return;
    }
    onSubmitEmail?.(trimmed);
    setFeedback(successMessage);
    setEmail("");
  };

  const classes = [
    styles.modal,
    inline ? styles.inline : "",
    !isOpen ? styles.closed : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div id={id} className={classes} aria-hidden={!isOpen}>
      <div className={styles.inner}>
        <div className={styles.container}>
          <div className={styles.grid}>
            <div className={styles.closeCell}>
              <button
                className={styles.closeButton}
                type="button"
                onClick={() => {
                  setFeedback(null);
                  onClose?.();
                }}
              >
                {closeLabel}
              </button>
            </div>
            <div className={styles.promptCell}>
              {promptLines[0]}
              <br />
              {promptLines[1]}
            </div>
            <div className={styles.formCell}>
              <form className={styles.form} onSubmit={handleSubmit}>
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={styles.input}
                  placeholder={placeholder}
                  aria-label={inputAriaLabel}
                />
                <button className={styles.submitButton} type="submit">
                  <span className={styles.submitLabel}>{submitLabel}</span>
                  <span aria-hidden="true">{submitIcon}</span>
                </button>
              </form>
              {feedback && <div className={styles.feedback}>{feedback}</div>}
            </div>
          </div>
        </div>
      </div>
      <div className={styles.background} />
    </div>
  );
}
