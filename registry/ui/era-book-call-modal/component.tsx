"use client";

import React, { useEffect, useState } from "react";
import { EraPillButton } from "@registry/ui/era-pill-button/component";
import styles from "./styles.module.css";

export interface EraBookCallSubmission {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface EraBookCallModalProps {
  id?: string;
  open?: boolean;
  heading?: string;
  description?: string;
  nameLabel?: string;
  emailLabel?: string;
  phoneLabel?: string;
  messageLabel?: string;
  legalPrefix?: string;
  legalLinkLabel?: string;
  legalHref?: string;
  submitLabel?: string;
  closeAriaLabel?: string;
  successEyebrow?: string;
  successHeading?: string;
  successBody?: string;
  showCenterCrest?: boolean;
  onClose?: () => void;
  onSubmit?: (values: EraBookCallSubmission) => void;
  className?: string;
}

export function EraBookCallModal({
  id,
  open = true,
  heading = "Book a call",
  description = "Leave your details and we will get back to you within 24 hours.",
  nameLabel = "Name:",
  emailLabel = "Email:",
  phoneLabel = "Phone:",
  messageLabel = "Message:",
  legalPrefix = "By submitting, you agree to our ",
  legalLinkLabel = "Privacy policy",
  legalHref = "#privacy",
  submitLabel = "Submit",
  closeAriaLabel = "Close booking dialog",
  successEyebrow = "We have received your request",
  successHeading = "Thank you",
  successBody = "Our advisory team will review your message and respond personally within one business day.",
  showCenterCrest = true,
  onClose,
  onSubmit,
  className = "",
}: EraBookCallModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) return;
    onSubmit?.({ name, email, phone, message });
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose?.();
  };

  return (
    <div id={id} role="dialog" aria-modal="true" aria-label={heading} className={`${styles.modal} ${className}`.trim()}>
      <div className={styles.backdrop} onClick={handleClose} aria-hidden="true" />
      <div className={styles.innerWrap}>
        <div className={styles.grid}>
          <div className={styles.card}>
            <div className={styles.closeWrap}>
              <button type="button" className={styles.closeBtn} aria-label={closeAriaLabel} onClick={handleClose}>
                <svg width="100%" height="100%" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M11.53 3.53C11.79 3.27 12.21 3.27 12.47 3.53C12.73 3.79 12.73 4.21 12.47 4.47L8.94 8L12.47 11.53C12.73 11.79 12.73 12.21 12.47 12.47C12.21 12.73 11.79 12.73 11.53 12.47L8 8.94L4.47 12.47C4.21 12.73 3.79 12.73 3.53 12.47C3.27 12.21 3.27 11.79 3.53 11.53L7.06 8L3.53 4.47C3.27 4.21 3.27 3.79 3.53 3.53C3.79 3.27 4.21 3.27 4.47 3.53L8 7.06L11.53 3.53Z"
                    fill="currentColor"
                  />
                </svg>
              </button>
            </div>

            {!submitted ? (
              <form className={styles.formBlock} onSubmit={handleSubmit}>
                <div className={styles.colLeft}>
                  <div className={styles.scriptWrap}>
                    <h2 className={styles.scriptTitle}>{heading}</h2>
                  </div>
                  <div className={styles.descBox}>
                    <p className={styles.labelBold}>{description}</p>
                  </div>
                </div>

                {showCenterCrest && (
                  <div className={styles.colCenter} aria-hidden="true">
                    <div className={styles.lineWrap}><div className={styles.lineV} /></div>
                    <div className={styles.centerLogo}>
                      <div className={styles.logoMark}>
                        <svg width="100%" height="100%" viewBox="0 0 40 40" fill="none">
                          <path d="M20 0L16.16 8.12C15.59 9.31 15.59 10.69 16.16 11.88L18.5 16.83C17.77 17.18 17.19 17.78 16.85 18.51L11.88 16.16C10.69 15.59 9.31 15.59 8.12 16.16L0 20V19.18C0 18.35 0.42 17.58 1.12 17.14L7.64 13C9.08 12.08 10.92 12.08 12.36 13L14.11 14.11L13 12.36C12.08 10.92 12.08 9.08 13 7.64L17.14 1.12C17.58 0.42 18.35 0 19.18 0H20Z" fill="currentColor" />
                          <path d="M20 40L23.84 31.88C24.41 30.69 24.41 29.31 23.84 28.12L21.5 23.17C22.23 22.82 22.81 22.22 23.15 21.49L28.12 23.84C29.31 24.41 30.69 24.41 31.88 23.84L40 20V20.82C40 21.65 39.58 22.42 38.88 22.86L32.36 27C30.92 27.92 29.08 27.92 27.64 27L25.89 25.89L27 27.64C27.92 29.08 27.92 30.92 27 32.36L22.86 38.88C22.42 39.58 21.65 40 20.82 40H20Z" fill="currentColor" />
                          <path d="M40 20L31.88 16.16C30.69 15.59 29.31 15.59 28.12 16.16L23.17 18.5C22.82 17.77 22.22 17.19 21.49 16.85L23.84 11.88C24.41 10.69 24.41 9.31 23.84 8.12L20 0H20.82C21.65 0 22.42 0.42 22.86 1.12L27 7.64C27.92 9.08 27.92 10.92 27 12.36L25.89 14.11L27.64 13C29.08 12.08 30.92 12.08 32.36 13L38.88 17.14C39.58 17.58 40 18.35 40 19.18V20Z" fill="currentColor" />
                          <path d="M0 20L8.12 23.84C9.31 24.41 10.69 24.41 11.88 23.84L16.83 21.5C17.18 22.23 17.78 22.81 18.51 23.15L16.16 28.12C15.59 29.31 15.59 30.69 16.16 31.88L20 40H19.18C18.35 40 17.58 39.58 17.14 38.88L13 32.36C12.08 30.92 12.08 29.08 13 27.64L14.11 25.89L12.36 27C10.92 27.92 9.08 27.92 7.64 27L1.12 22.86C0.42 22.42 0 21.65 0 20.82V20Z" fill="currentColor" />
                        </svg>
                      </div>
                    </div>
                    <div className={styles.lineWrap}><div className={styles.lineV} /></div>
                  </div>
                )}

                <div className={styles.colRight}>
                  <div className={styles.formInner}>
                    <div className={styles.fieldsList}>
                      <div className={styles.field}>
                        <label htmlFor="era-call-name" className={`${styles.fieldLabel} ${styles.labelReg}`}>{nameLabel}</label>
                        <input id="era-call-name" className={styles.input} type="text" required value={name} onChange={(e) => setName(e.target.value)} />
                      </div>
                      <div className={styles.field}>
                        <label htmlFor="era-call-email" className={`${styles.fieldLabel} ${styles.labelReg}`}>{emailLabel}</label>
                        <input id="era-call-email" className={styles.input} type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
                      </div>
                      <div className={styles.field}>
                        <label htmlFor="era-call-phone" className={`${styles.fieldLabel} ${styles.labelReg}`}>{phoneLabel}</label>
                        <input id="era-call-phone" className={styles.input} type="tel" required value={phone} onChange={(e) => setPhone(e.target.value.replace(/[^\d+\- ]/g, ""))} />
                      </div>
                      <div className={styles.field}>
                        <label htmlFor="era-call-message" className={`${styles.fieldLabel} ${styles.labelReg}`}>{messageLabel}</label>
                        <textarea id="era-call-message" className={styles.textarea} value={message} onChange={(e) => setMessage(e.target.value)} />
                      </div>
                    </div>

                    <div className={styles.formBottom}>
                      <div className={styles.legalText}>
                        <span>{legalPrefix}</span>
                        <a href={legalHref} className={styles.legalLink} onClick={handleClose}>{legalLinkLabel}</a>
                      </div>
                      <EraPillButton type="submit" label={submitLabel} tone="on-light" />
                    </div>
                  </div>
                </div>
              </form>
            ) : (
              <div className={styles.successBox}>
                <p className={styles.labelBold}>{successEyebrow}</p>
                <p className={styles.scriptTitle}>{successHeading}</p>
                <p className={styles.successDesc}>{successBody}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
