"use client";

import { useState } from "react";
import { GarcyContactWindow } from "./component";

export default function GarcyContactWindowPreview() {
  const [open, setOpen] = useState(true);
  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "linear-gradient(145deg, var(--rk-surface-elevated) 4%, var(--rk-bg) 91%)" }}>
      <button type="button" onClick={() => setOpen(true)} style={{ font: "500 11px var(--rk-font-body)", color: "var(--rk-fg)", background: "transparent", border: "1px solid var(--rk-border)", borderRadius: 999, padding: "10px 16px" }}>
        Start a project
      </button>
      <GarcyContactWindow
        open={open}
        onClose={() => setOpen(false)}
        services={[
          { title: "Brand identity & packaging", budgets: ["10k–15k", "15k–25k", "25k–40k"] },
          { title: "Website design", budgets: ["8k–12k", "12k–20k", "20k–35k"] },
          { title: "App & SaaS product design", budgets: ["15k–25k", "25k–40k", "40k–70k"] },
          { title: "Brand & digital product", budgets: ["25k–40k", "40k–60k", "60k–100k"] },
        ]}
        onSubmit={async () => undefined}
        bookCallHref="#book-a-call"
        showBookCall={true}
        copy={{
          intro: "You’ve got something that matters. We’re here to take it further, with care, clarity, and the kind of outcome that makes you smile in disbelief. Tell us what’s on your mind, and we’ll get back within 24 hours.",
          introStrong: "Let’s make it happen.",
        }}
        dialogLabel="Start a project"
        closeLabel="Close contact form"
        escLabel="esc"
        initialStep={1}
      />
    </div>
  );
}
