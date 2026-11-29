"use client";

import { useState } from "react";
import { LocoNewsletterOverlay } from "./component";

export default function Preview() {
  const [open, setOpen] = useState(true);

  return (
    <div
      style={{
        width: "100vw",
        marginLeft: "calc(50% - 50vw)",
        minHeight: "360px",
        position: "relative",
      }}
    >
      {!open && (
        <div style={{ padding: "2rem" }}>
          <button
            type="button"
            onClick={() => setOpen(true)}
            style={{
              fontSize: "var(--rk-font-size-medium, 26px)",
              cursor: "pointer",
              background: "transparent",
              border: 0,
            }}
          >
            Open newsletter overlay →
          </button>
        </div>
      )}
      <LocoNewsletterOverlay
        id="preview-newsletter-overlay"
        isOpen={open}
        onClose={() => setOpen(false)}
        closeLabel="× Close"
        promptLines={["Give an email,", "get the newsletter"]}
        placeholder="name@email.com"
        inputAriaLabel="Email address"
        submitLabel="Subscribe"
        submitIcon="→"
        invalidEmailMessage="Please enter a valid email address."
        successMessage="Check your email to confirm your subscription. Thanks."
        inline={true}
      />
    </div>
  );
}
