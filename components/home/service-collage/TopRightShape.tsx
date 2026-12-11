import { layerClass, roundedPolygon } from "./geometry";

const TOP_RIGHT_CLIP = roundedPolygon([
  { x: 507.7, y: -6 },
  { x: 757.4, y: -6 },
  { x: 861, y: 168, r: 18 },
  { x: 660, y: 168, r: 34 },
]);

export const TopRightShape = () => (
  <div
    className={layerClass}
    style={{ clipPath: TOP_RIGHT_CLIP, backgroundColor: "#0361d8" }}
  />
);
