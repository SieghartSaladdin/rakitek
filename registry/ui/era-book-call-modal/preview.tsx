"use client";

import { useState } from "react";
import { EraBookCallModal } from "./component";
import { EraPillButton } from "@registry/ui/era-pill-button/component";

export default function EraBookCallModalPreview() {
  const [open, setOpen] = useState(true);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--rk-bg)",
      }}
    >
      <EraPillButton label="Open booking dialog" onClick={() => setOpen(true)} tone="on-light" />
      <EraBookCallModal
        id="preview-book-call-modal"
        open={open}
        heading="Book a call"
        description="Leave your details and we will get back to you within 24 hours."
        nameLabel="Name:"
        emailLabel="Email:"
        phoneLabel="Phone:"
        messageLabel="Message:"
        legalPrefix="By submitting, you agree to our "
        legalLinkLabel="Privacy policy"
        legalHref="#privacy"
        submitLabel="Submit"
        closeAriaLabel="Close booking dialog"
        successEyebrow="We have received your request"
        successHeading="Thank you"
        successBody="Our advisory team will review your message and respond personally within one business day."
        showCenterCrest={true}
        onClose={() => setOpen(false)}
      />
    </div>
  );
}
