"use client";

import { LocoShuffleText } from "@registry/ui/loco-shuffle-text/component";
import { LocoShopTile } from "@registry/ui/loco-shop-tile/component";
import styles from "./styles.module.css";

export interface LocoDirectoryItem {
  title: string;
  href: string;
  external?: boolean;
  icon?: string;
}

export interface LocoDirectoryGroup {
  title: string;
  items: LocoDirectoryItem[];
}

export interface LocoExtrasProduct {
  title: string;
  price?: number;
  priceText?: string;
  href: string;
  external?: boolean;
  imageSrc?: string;
  imageAlt?: string;
  ctaLabel?: string;
}

export interface LocoExtrasDirectoryProps {
  id?: string;
  heading?: string;
  countLabel?: string;
  showCount?: boolean;
  groups?: LocoDirectoryGroup[];
  products?: LocoExtrasProduct[];
  showProducts?: boolean;
  defaultRowIcon?: string;
  defaultProductCtaLabel?: string;
  formatPrice?: (value: number) => string;
}

const DEFAULT_GROUPS: LocoDirectoryGroup[] = [
  {
    title: "Articles",
    items: [
      { title: "Studio x Solaris : Innovation Needs a Companion", href: "#article-1" },
      { title: "Studio x Chivalry: How We Became More Than Just Collaborators", href: "#article-2" },
      { title: "Should I use smooth scroll choreography on my project?", href: "#article-3" },
      { title: "Why we favor lean architectures over heavy abstractions", href: "#article-4" },
      { title: "The evolution of the creative workspace as we know it", href: "#article-5" },
      { title: "A few things your UX designer can learn from behavioral science", href: "#article-6" },
    ],
  },
  {
    title: "Culture",
    items: [
      { title: "(2024) Studio Retreat in Kingston", href: "#retreat-2024" },
      { title: "(2023) Studio Retreat in Lisbon", href: "#retreat-2023" },
      { title: "(2022) Studio Retreat in Oaxaca", href: "#retreat-2022" },
      { title: "(2019) Studio Retreat in Kyoto", href: "#retreat-2019" },
      { title: "(2018) Studio Retreat in Reykjavik", href: "#retreat-2018" },
      { title: "(2017) Studio Retreat in Palma", href: "#retreat-2017" },
    ],
  },
  {
    title: "Store",
    items: [{ title: "Check out our gear", href: "#store" }],
  },
];

const DEFAULT_PRODUCTS: LocoExtrasProduct[] = [
  {
    title: "Studio Edition White T-Shirt",
    price: 30,
    href: "#product-tee",
    imageSrc: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Studio Edition Sand Cap",
    price: 25,
    href: "#product-cap",
    imageSrc: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=900&q=80",
  },
];

export function LocoExtrasDirectory({
  id,
  heading = "Extras",
  countLabel,
  showCount = true,
  groups = DEFAULT_GROUPS,
  products = DEFAULT_PRODUCTS,
  showProducts = true,
  defaultRowIcon = "  ↗",
  defaultProductCtaLabel = "Buy now→",
  formatPrice,
}: LocoExtrasDirectoryProps) {
  const totalCount = groups.reduce((acc, g) => acc + g.items.length, 0);
  const resolvedCount = countLabel ?? `(${totalCount})`;

  return (
    <section id={id} className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.title}>
          <span>{heading}</span>
          {showCount && <span>{resolvedCount}</span>}
        </h2>

        {groups.map((group) => (
          <div key={group.title} className={styles.group}>
            <div className={styles.groupInner}>
              <h3 className={styles.groupTitle}>{group.title}</h3>
              <div className={styles.groupGrid}>
                <div className={styles.groupListCol}>
                  <ul className={styles.list}>
                    {group.items.map((item) => (
                      <li key={item.title} className={styles.row}>
                        <div className={styles.rowItem}>
                          <a
                            href={item.href}
                            className={styles.rowLink}
                            target={item.external ? "_blank" : undefined}
                            rel={item.external ? "noopener noreferrer" : undefined}
                            data-icon={item.icon ?? defaultRowIcon}
                          >
                            <LocoShuffleText text={item.title} />
                          </a>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ))}

        {showProducts && products.length > 0 && (
          <div className={styles.productsWrap}>
            <div className={styles.productsGrid}>
              {products.map((product, idx) => (
                <LocoShopTile
                  key={product.title}
                  title={product.title}
                  price={product.price}
                  priceText={product.priceText}
                  formatPrice={formatPrice}
                  ctaLabel={product.ctaLabel ?? defaultProductCtaLabel}
                  href={product.href}
                  external={product.external}
                  imageSrc={product.imageSrc}
                  imageAlt={product.imageAlt}
                  className={idx % 2 === 0 ? styles.tilePrimary : styles.tileSecondary}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
