"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { GarcyFloppyDisk, type GarcyFloppyDiskProps } from "@registry/ui/garcy-floppy-disk/component";
import { GarcyKeycapButton } from "@registry/ui/garcy-keycap-button/component";
import { dropDialog, growFrom, zoomOut } from "./motion";
import { screenRaster } from "./raster";
import { ResultsList } from "./results-list";
import { searchItems, type GarcyPaletteItem } from "./search";
import list from "./results.module.css";
import styles from "./styles.module.css";

export type { GarcyPaletteItem };
export { screenRaster };

export interface GarcyCommandPaletteProps {
  open: boolean;
  onClose: () => void;
  /** Shown while the query and filter are empty. */
  defaultItems: GarcyPaletteItem[];
  /** Searched together with defaultItems once the visitor types or filters. */
  searchableItems?: GarcyPaletteItem[];
  filters?: { label: string; type: string }[];
  placeholder?: string;
  searchLabel?: string;
  dialogLabel?: string;
  filtersLabel?: string;
  resultsLabel?: string;
  noResultsLabel?: string;
  closeLabel?: string;
  escLabel?: string;
  enterLabel?: string;
  brandLabel?: string;
  /** Called instead of navigating to `item.href`. */
  onSelect?: (item: GarcyPaletteItem) => void;
  showFloppy?: boolean;
  floppy?: Omit<GarcyFloppyDiskProps, "hidden">;
  floppyHint?: string;
  floppySubHint?: string;
  /** Types the placeholder in letter by letter on open. */
  typePlaceholder?: boolean;
  /** Selector of the screen re-rastered behind the opening dialog. */
  rasterSelector?: string;
  /** Choosing a result pixelates and zooms the window, then drops the dialog away. */
  exitAnimation?: boolean;
}

export function GarcyCommandPalette({
  open,
  onClose,
  defaultItems,
  searchableItems = [],
  filters = [],
  placeholder = "Search",
  searchLabel = "Search",
  dialogLabel = "Search and navigation",
  filtersLabel = "Search filters",
  resultsLabel = "Suggestions",
  noResultsLabel = "No matches. Try another word or filter.",
  closeLabel = "Close search",
  escLabel = "esc",
  enterLabel = "Enter",
  brandLabel,
  onSelect,
  showFloppy = true,
  floppy,
  floppyHint = "more discs coming soon",
  floppySubHint = "Drag to rotate",
  typePlaceholder = true,
  rasterSelector = "main",
  exitAnimation = true,
}: GarcyCommandPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const rowsRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const windowRef = useRef<HTMLDivElement | null>(null);
  const rasterRef = useRef<HTMLCanvasElement | null>(null);
  const navigatingRef = useRef(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const [active, setActive] = useState(0);
  const [shownPlaceholder, setShownPlaceholder] = useState(placeholder);
  const [opening, setOpening] = useState(false);
  const typing = Boolean(query.trim() || filter);
  const visible = useMemo(
    () => searchItems(typing ? [...defaultItems, ...searchableItems] : defaultItems, query, filter),
    [typing, defaultItems, searchableItems, query, filter],
  );
  const [selection, setSelection] = useState({ y: 0, h: 0 });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      const origin = document.activeElement instanceof HTMLElement && document.activeElement.closest("button,a") ? document.activeElement : null;
      [setQuery, setFilter].forEach((reset) => reset(""));
      setActive(0);
      navigatingRef.current = false;
      dialog.showModal();
      const grow = windowRef.current ? growFrom(origin, windowRef.current) : undefined;
      const raster = rasterRef.current;
      const stopRaster = raster ? screenRaster(document.querySelector<HTMLElement>(rasterSelector), raster, getComputedStyle(raster).color) : () => undefined;
      inputRef.current?.focus();
      setOpening(true);
      return () => {
        grow?.cancel();
        stopRaster();
      };
    } else if (!open && dialog.open) dialog.close();
  }, [open, rasterSelector]);

  useEffect(() => {
    if (!opening) return;
    const timers = [window.setTimeout(() => setOpening(false), 850)];
    if (typePlaceholder && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShownPlaceholder("");
      for (let i = 1; i <= placeholder.length; i++) timers.push(window.setTimeout(() => setShownPlaceholder(placeholder.slice(0, i)), 180 + i * 45));
    }
    return () => timers.forEach(clearTimeout);
  }, [opening, placeholder, typePlaceholder]);

  useEffect(() => {
    const row = rowsRef.current[active];
    setSelection(row ? { y: row.offsetTop, h: row.offsetHeight } : { y: 0, h: 0 });
  }, [active, visible]);

  const activate = async (item: GarcyPaletteItem) => {
    const dialog = dialogRef.current, panel = windowRef.current;
    if (navigatingRef.current) return;
    if (!exitAnimation || !dialog || !panel || item.href === "#contact") {
      if (!onSelect) return window.location.assign(item.href);
      onSelect(item);
      return onClose();
    }
    navigatingRef.current = true;
    const finishZoom = await zoomOut(panel);
    if (!onSelect) return window.location.assign(item.href);
    onSelect(item);
    const finishDrop = await dropDialog(dialog);
    onClose();
    [finishZoom, finishDrop].forEach((finish) => finish());
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const n = Math.max(1, visible.length);
      const next = (active + (e.key === "ArrowDown" ? 1 : -1) + n) % n;
      setActive(next);
      rowsRef.current[next]?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter" && e.target === inputRef.current && visible[active]) {
      e.preventDefault();
      void activate(visible[active]);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className={[styles.dialog, opening ? `${styles.opening} ${list.opening}` : "", typing ? list.typing : ""].filter(Boolean).join(" ")}
      aria-label={dialogLabel}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={() => open && onClose()}
      onKeyDown={onKeyDown}
    >
      <canvas ref={rasterRef} className={styles.raster} aria-hidden="true" />
      <div className={styles.tv} aria-hidden="true" />
      {brandLabel && <span className={styles.brand}>{brandLabel}</span>}
      <div className={styles.close}>
        <GarcyKeycapButton variant="escape" keyLabel={escLabel} ariaLabel={closeLabel} onClick={onClose} />
      </div>
      <div className={styles.composition}>
        <div ref={windowRef} className={styles.window}>
          <label className={styles.searchRow}>
            <svg className={styles.searchIcon} width="24" height="23" viewBox="0 0 24 23" fill="none" aria-hidden="true">
              <path d="M6.6 13.6C3.3 13.3.6 10.6.6 7.1A6.5 6.5 0 0 1 7.1.6h9.8a6.5 6.5 0 0 1 4.6 11.1" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="14.1" cy="12.6" r="5.4" stroke="currentColor" strokeWidth="1.2" />
              <path d="m18 16.6 5.5 5.4" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            <input
              ref={inputRef}
              aria-label={searchLabel}
              role="combobox"
              aria-autocomplete="list"
              aria-expanded="true"
              aria-controls="garcy-palette-results"
              aria-activedescendant={visible[active] ? `garcy-palette-result-${active}` : undefined}
              autoComplete="off"
              spellCheck={false}
              placeholder={shownPlaceholder}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
            />
          </label>
          <section className={styles.panel}>
            {filters.length > 0 && (
              <div className={styles.filters} aria-label={filtersLabel}>
                {filters.map((f) => (
                  <button
                    key={f.type}
                    type="button"
                    aria-pressed={filter === f.type}
                    onClick={() => {
                      setFilter((cur) => (cur === f.type ? "" : f.type));
                      setActive(0);
                      inputRef.current?.focus();
                    }}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            )}
            <ResultsList
              items={visible}
              active={active}
              selection={selection}
              rowsRef={rowsRef}
              resultsLabel={resultsLabel}
              noResultsLabel={noResultsLabel}
              enterLabel={enterLabel}
              onHover={(i) => !opening && setActive(i)}
              onActivate={(e, item) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                void activate(item);
              }}
            />
          </section>
        </div>
      </div>
      {showFloppy && (
        <div className={list.floppy}>
          <GarcyFloppyDisk {...floppy} hidden={typing} />
          <p className={list.eject}>
            {floppyHint}
            <span>{floppySubHint}</span>
          </p>
        </div>
      )}
    </dialog>
  );
}

export default GarcyCommandPalette;
