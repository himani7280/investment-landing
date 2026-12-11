import { COLLAGE_FONT, createGeometry, layerClass } from "../collage-geometry";

export type { Corner } from "../collage-geometry";
export { COLLAGE_FONT, layerClass };

// The About artwork is 594 x 530 px.
export const { toPercentX, toPercentY, toContainerWidth, placeText, roundedPolygon } =
  createGeometry(594, 530);
