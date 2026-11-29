"use client";

import type { MouseEvent } from "react";
import { LocoShuffleText } from "@registry/ui/loco-shuffle-text/component";
import styles from "./styles.module.css";

export interface LocoShopTileProps {
  id?: string;
  title: string;
  price?: number;
  priceText?: string;
  formatPrice?: (value: number) => string;
  ctaLabel?: string;
  href?: string;
  external?: boolean;
  imageSrc?: string;
  imageAlt?: string;
  placeholderLabel?: string;
  showPrice?: boolean;
  showCta?: boolean;
  className?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}

const defaultFormatPrice = (value: number) => `${value} USD`;

export function LocoShopTile({
  id,
  title,
  price,
  priceText,
  formatPrice = defaultFormatPrice,
  ctaLabel = "Buy now→",
  href = "#shop-item",
  external = false,
  imageSrc,
  imageAlt,
  placeholderLabel = "Studio Edition",
  showPrice = true,
  showCta = true,
  className,
  onClick,
}: LocoShopTileProps) {
  const renderedPrice =
    priceText !== undefined
      ? priceText
      : price !== undefined
        ? formatPrice(price)
        : undefined;

  const classes = [styles.tile, href ? styles.clickable : "", className ?? ""]
    .filter(Boolean)
    .join(" ");

  return (
    <article id={id} className={classes}>
      <div className={styles.media}>
        <span className={styles.mediaInner}>
          {imageSrc ? (
            <img
              className={styles.img}
              alt={imageAlt ?? title}
              width={1440}
              height={1640}
              src={imageSrc}
              loading="lazy"
            />
          ) : (
            <span className={styles.placeholder}>{placeholderLabel}</span>
          )}
        </span>
      </div>

      <div className={styles.infos}>
        <h3 className={styles.title}>
          <LocoShuffleText text={title} />
        </h3>
        {showCta && (
          <div className={styles.cta} aria-hidden="true">
            {ctaLabel}
          </div>
        )}
        {showPrice && renderedPrice && <span className={styles.price}>{renderedPrice}</span>}
      </div>

      {href && (
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className={styles.link}
          onClick={onClick}
        >
          {ctaLabel}
        </a>
      )}
    </article>
  );
}
