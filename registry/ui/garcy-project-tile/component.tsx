"use client";

import { forwardRef, type CSSProperties, type MouseEventHandler } from "react";
import styles from "./styles.module.css";

export { pixelCard, type PixelCard } from "./pixel-card";

export interface GarcyProjectTileProps {
  name: string;
  services?: string[];
  imageSrc?: string;
  imageAlt?: string;
  href?: string;
  /** Only intercepts navigation when a handler is passed. */
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  /** rail: flat card for horizontal rails; dome: warped gallery tile scaled by `scale`. */
  variant?: "rail" | "dome";
  /** Caption/radius scale for the dome variant (tile width / 458). */
  scale?: number;
  /** CSS width of the tile; height follows the 458:498 ratio. */
  width?: string;
  headingLevel?: "h2" | "h3";
  style?: CSSProperties;
  imageStyle?: CSSProperties;
  className?: string;
}

export const GarcyProjectTile = forwardRef<HTMLAnchorElement, GarcyProjectTileProps>(function GarcyProjectTile(
  {
    name,
    services = [],
    imageSrc,
    imageAlt = "",
    href = "#",
    onClick,
    variant = "rail",
    scale = 1,
    width = "100%",
    headingLevel = "h3",
    style,
    imageStyle,
    className,
  },
  ref,
) {
  const Heading = headingLevel;
  const vars = { "--project-scale": String(scale), "--tile-width": width, ...style } as CSSProperties;
  return (
    <a ref={ref} className={[styles.tile, styles[variant], className ?? ""].filter(Boolean).join(" ")} href={href} onClick={onClick} style={vars} draggable={false}>
      {imageSrc && <img className={styles.image} src={imageSrc} alt={imageAlt} loading="lazy" decoding="async" draggable={false} style={imageStyle} />}
      <div className={styles.caption}>
        <Heading className={styles.name}>{name}</Heading>
        {services.length > 0 && (
          <p className={styles.services}>
            {services.map((service) => (
              <span key={service}>{service}</span>
            ))}
          </p>
        )}
      </div>
    </a>
  );
});

export default GarcyProjectTile;
