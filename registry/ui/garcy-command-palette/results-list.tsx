"use client";

import type { MouseEvent, MutableRefObject } from "react";
import type { GarcyPaletteItem } from "./search";
import list from "./results.module.css";

interface ResultsListProps {
  items: GarcyPaletteItem[];
  active: number;
  selection: { y: number; h: number };
  rowsRef: MutableRefObject<(HTMLAnchorElement | null)[]>;
  resultsLabel: string;
  noResultsLabel: string;
  enterLabel: string;
  onHover: (index: number) => void;
  onActivate: (event: MouseEvent<HTMLAnchorElement>, item: GarcyPaletteItem) => void;
}

/** Result rows with the sliding selection highlight and the empty-state status line. */
export function ResultsList({ items, active, selection, rowsRef, resultsLabel, noResultsLabel, enterLabel, onHover, onActivate }: ResultsListProps) {
  return (
    <>
      <div className={list.results} id="garcy-palette-results" role="listbox" aria-label={resultsLabel}>
        <div className={list.selection} aria-hidden="true" hidden={!items.length} style={{ transform: `translateY(${selection.y}px)`, height: selection.h }} />
        {items.map((item, i) => (
          <a
            key={`${item.type}-${item.href}-${item.title}`}
            ref={(node) => {
              rowsRef.current[i] = node;
            }}
            id={`garcy-palette-result-${i}`}
            className={list.result}
            href={item.href}
            role="option"
            aria-selected={i === active}
            tabIndex={-1}
            onPointerEnter={() => onHover(i)}
            onClick={(e) => onActivate(e, item)}
          >
            <span className={list.resultTitle}>
              {item.title}
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <circle cx="6" cy="6" r="5.8" stroke="currentColor" strokeWidth=".4" />
                <path d="M2.7 6h5.9M5.8 2.75 9.05 6 5.8 9.25" stroke="currentColor" strokeWidth=".4" />
              </svg>
            </span>
            <span className={list.resultType}>
              {item.type}
              <span className={list.enter}>{enterLabel}</span>
            </span>
          </a>
        ))}
      </div>
      <p className={list.status} role="status">
        {items.length ? "" : noResultsLabel}
      </p>
    </>
  );
}
