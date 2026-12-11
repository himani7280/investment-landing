import type { Corner } from "../collage-geometry";

/**
 * Outline of the photo (912 x 1157 artwork space). It is not used at runtime:
 * the visible shape comes from `/public/service-photo-mask.png`, which was
 * rendered from this outline. Edit this and regenerate the mask to reshape.
 */
export const PHOTO_CORNERS: Corner[] = [
  { x: 0, y: 0 },
  { x: 492.2, y: 0, r: 30 }, // rounded start of the top-left diagonal band
  { x: 668.5, y: 203.5, r: 14 }, // end of the top-left diagonal band
  { x: 912, y: 203.5, r: 86 }, // rounded top-right corner of the right photo piece
  { x: 912, y: 928 },
  { x: 588.5, y: 928, r: 62 }, // top-left corner of the white "Your Goals" card
  { x: 588.5, y: 1157, r: 30 },
  { x: 507, y: 1157, r: 8 },
  { x: 0, y: 650, r: 3 }, // diagonal gap above the navy card
];
