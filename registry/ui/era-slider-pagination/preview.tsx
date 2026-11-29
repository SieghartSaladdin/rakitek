"use client";

import { useState } from "react";
import { EraSliderPagination } from "./component";

export default function EraSliderPaginationPreview() {
  const [current, setCurrent] = useState(0);
  const total = 3;

  return (
    <div
      style={{
        minHeight: "36vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--rk-surface)",
        padding: "48px 24px",
      }}
    >
      <EraSliderPagination
        id="preview-slider-pagination"
        current={current}
        total={total}
        progress={((current + 1) / total) * 100}
        prevAriaLabel="Previous slide"
        nextAriaLabel="Next slide"
        tone="on-light"
        onPrev={() => setCurrent((c) => (c - 1 + total) % total)}
        onNext={() => setCurrent((c) => (c + 1) % total)}
      />
    </div>
  );
}
