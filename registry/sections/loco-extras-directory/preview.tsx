import { LocoExtrasDirectory } from "./component";

export default function Preview() {
  return (
    <div style={{ display: "flow-root", backgroundColor: "var(--rk-bg)" }}>
      <LocoExtrasDirectory
      id="preview-extras-directory"
      heading="Extras"
      countLabel="(13)"
      showCount={true}
      groups={[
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
      ]}
      products={[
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
      ]}
      showProducts={true}
      defaultRowIcon="  ↗"
      defaultProductCtaLabel="Buy now→"
      />
    </div>
  );
}
