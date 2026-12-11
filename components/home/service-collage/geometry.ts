import { COLLAGE_FONT, createGeometry, layerClass } from "../collage-geometry";

export { COLLAGE_FONT, layerClass };

// The Services artwork is 912 x 1157 px.
export const CANVAS = { width: 912, height: 1157 };

export const { toPercentX, toPercentY, toContainerWidth, placeText, roundedPolygon } =
  createGeometry(CANVAS.width, CANVAS.height);
