/** Data the copied engine reads (the source imports it from its data folder). The component fills it from props. */
export type GalleryImage = { src: string; group: "product-mockups" | "studio-photos"; width: number; height: number };

export const GALLERY_IMAGES: GalleryImage[] = [];

export function fill<T>(target: T[], values: readonly T[]) {
  target.splice(0, target.length, ...values);
}
