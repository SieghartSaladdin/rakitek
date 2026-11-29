import { LocoShopTile } from "./component";

export default function Preview() {
  return (
    <div style={{ width: "420px", maxWidth: "100%" }}>
      <LocoShopTile
        id="preview-shop-tile"
        title="Studio Archive Heavyweight Tee"
        price={30}
        ctaLabel="Buy now→"
        href="#store"
        external={false}
        imageSrc="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80"
        imageAlt="Studio Archive Heavyweight Tee"
        placeholderLabel="Edition 01"
        showPrice={true}
        showCta={true}
      />
    </div>
  );
}
