"use client";

import { useRef } from "react";
import { ICONS } from "./assets";
import { FLOPPY } from "./content";
import { $, reducedMotion } from "./dom";
import { floppyModel } from "./floppy";
import { setupGrip } from "./grip";
import { pixelFloppy } from "./menu-effects";
import { useEngine } from "./scope";
import "./defaults.css";
import "./floppy.css";

export interface GarcyFloppyDiskProps {
  /** Label of the disk: small logo, embossed letter on the shell, two edition lines and a serial. */
  logoSrc?: string;
  letter?: string;
  edition?: [string, string];
  serial?: string;
  rotateLabel?: string;
  /** Caption under the disk; the second part sits on its own line. */
  caption?: [string, string];
  /** Drag to rotate, hover glitch, and a pixel dissolve when `hidden` flips (source studio menu). */
  engine?: boolean;
  hidden?: boolean;
}

/** The source's solid CSS 3D floppy disk from the studio search window. Place it in a positioned parent. */
function GarcyFloppyDiskMarkup({
  logoSrc = ICONS.logo,
  letter = "n",
  edition = ["JOY THROUGH DESIGN", "STUDIO ARCHIVE / 01"],
  serial = "NW-2026",
  rotateLabel = "Drag to rotate floppy",
  caption = ["more discs coming soon", "Drag to rotate"],
  engine = true,
  hidden = false,
}: GarcyFloppyDiskProps) {
  const ref = useRef<HTMLDivElement>(null);
  const dissolve = useRef<(hidden: boolean) => void>(() => {});
  Object.assign(FLOPPY, { logo: logoSrc, letter, edition: edition.join("<br>"), serial });
  useEngine(ref, (root) => {
    if (!engine) return;
    setupGrip(root, $(".floppy-grip", root));
    dissolve.current = pixelFloppy(root, reducedMotion());
  });
  const shown = useRef(hidden);
  if (shown.current !== hidden) {
    shown.current = hidden;
    dissolve.current(hidden);
  }
  return (
    <div ref={ref} className="menu-floppy">
      <button className="floppy-grip" aria-label={rotateLabel} dangerouslySetInnerHTML={{ __html: floppyModel("garcy") }} />
      <p className="menu-eject">
        {caption[0]}
        <span>{caption[1]}</span>
      </p>
    </div>
  );
}

/** Root of the copied stylesheet's `@scope ([data-garcy])`: the source CSS applies inside it under every style. */
export function GarcyFloppyDisk(props: GarcyFloppyDiskProps) {
  return (
    <div data-garcy="" style={{ display: "contents" }}>
      <GarcyFloppyDiskMarkup {...props} />
    </div>
  );
}

export default GarcyFloppyDisk;
