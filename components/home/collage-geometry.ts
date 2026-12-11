/**
 * Shared clip-path / mask helpers for the image collages.
 * Shapes are authored in the pixel space of the original artwork
 * (`width` x `height`) and converted to percentages, so every layer scales
 * with its container.
 */
import type { CSSProperties } from "react";

const BEZIER_STEPS = 10;

export const COLLAGE_FONT = "var(--font-poppins), Poppins, sans-serif";
export const layerClass = "pointer-events-none absolute inset-0";

type Point = { x: number; y: number };
export type Corner = Point & { r?: number };

const sampleCubic = (p0: Point, p1: Point, p2: Point, p3: Point): Point[] =>
  Array.from({ length: BEZIER_STEPS + 1 }, (_, i) => {
    const t = i / BEZIER_STEPS;
    const u = 1 - t;
    return {
      x: u ** 3 * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t ** 3 * p3.x,
      y: u ** 3 * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t ** 3 * p3.y,
    };
  });

const unit = (from: Point, to: Point) => {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.hypot(dx, dy);
  return { x: dx / length, y: dy / length, length };
};

const roundCorner = (prev: Point, corner: Corner, next: Point): Point[] => {
  const radius = corner.r ?? 0;
  if (radius === 0) return [corner];

  const toPrev = unit(corner, prev);
  const toNext = unit(corner, next);
  const angle = Math.acos(toPrev.x * toNext.x + toPrev.y * toNext.y);
  const reach = Math.min(radius / Math.tan(angle / 2), toPrev.length / 2, toNext.length / 2);
  const effectiveRadius = reach * Math.tan(angle / 2);
  const handle = (4 / 3) * Math.tan((Math.PI - angle) / 4) * effectiveRadius;

  const start = { x: corner.x + toPrev.x * reach, y: corner.y + toPrev.y * reach };
  const end = { x: corner.x + toNext.x * reach, y: corner.y + toNext.y * reach };

  return sampleCubic(
    start,
    { x: start.x - toPrev.x * handle, y: start.y - toPrev.y * handle },
    { x: end.x - toNext.x * handle, y: end.y - toNext.y * handle },
    end,
  );
};

export const createGeometry = (width: number, height: number) => {
  const toPercentX = (x: number) => (x / width) * 100;
  const toPercentY = (y: number) => (y / height) * 100;
  const toContainerWidth = (px: number) => `${((px / width) * 100).toFixed(4)}cqw`;

  const placeText = (left: number, top: number): CSSProperties => ({
    position: "absolute",
    left: `${toPercentX(left)}%`,
    top: `${toPercentY(top)}%`,
    whiteSpace: "pre-line",
  });

  const formatPoint = ({ x, y }: Point) =>
    `${toPercentX(x).toFixed(3)}% ${toPercentY(y).toFixed(3)}%`;

  /** Builds a `clip-path: polygon(...)` value (in %) from corners with optional radius. */
  const roundedPolygon = (corners: Corner[]) => {
    const points = corners.flatMap((corner, index) =>
      roundCorner(
        corners[(index - 1 + corners.length) % corners.length],
        corner,
        corners[(index + 1) % corners.length],
      ),
    );
    return `polygon(${points.map(formatPoint).join(", ")})`;
  };

  return { toPercentX, toPercentY, toContainerWidth, placeText, roundedPolygon };
};
