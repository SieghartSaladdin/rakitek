/** Data the copied engine reads (the source imports it from its data folder). The component fills it before loading the engine. */
export type GalleryImage = { src: string; group: "product-mockups" | "studio-photos"; width: number; height: number };

/** Studio photos (`group: "studio-photos"`) extend the team strip. */
export const GALLERY_IMAGES: GalleryImage[] = [];
export const STUDIO_PHOTO_ALT = { text: "" };
