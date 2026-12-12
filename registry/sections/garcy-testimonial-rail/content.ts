/** Data the copied engine reads (the source imports it from its data folder and public assets). The component fills it before loading the engine. */
/** Client logo names: the first eleven sit on the wall, the rest rotate in. */
export const CLIENT_LOGOS: string[] = [];
export const LOGO_SRC: Record<string, string> = {};

/** Video testimonials by id: full-length player file, and the portrait loop used on phones. */
export const VIDEO_FULL: Record<string, string> = {};
export const VIDEO_PORTRAIT: Record<string, { poster: string; loop: string }> = {};
