import { layerClass, roundedPolygon } from "./geometry";

const TOP_RIGHT_CLIP = roundedPolygon([
  { x: 429.3, y: 2.5, r: 5 },
  { x: 513.3, y: 2.5, r: 20 },
  { x: 579, y: 83.5, r: 5 },
  { x: 495, y: 83.5, r: 20 },
]);

export const TopRightShape = () => (
  <div
    className={layerClass}
    style={{ clipPath: TOP_RIGHT_CLIP, backgroundColor: "#3269c6" }}
  />
);
