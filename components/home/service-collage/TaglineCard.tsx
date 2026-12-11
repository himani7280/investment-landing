import {
  COLLAGE_FONT,
  layerClass,
  placeText,
  roundedPolygon,
  toContainerWidth,
  toPercentX,
  toPercentY,
} from "./geometry";

const TAGLINE_CARD_CLIP = roundedPolygon([
  { x: 0, y: 667, r: 6 },
  { x: 488, y: 1157, r: 7 },
  { x: 0, y: 1157, r: 14 },
]);

type TaglineCardProps = { tagline: string };

export const TaglineCard = ({ tagline }: TaglineCardProps) => (
  <div className={layerClass}>
    <div
      className="absolute inset-0"
      style={{ clipPath: TAGLINE_CARD_CLIP, backgroundColor: "#0a306a" }}
    />
    <p
      style={{
        ...placeText(48, 897),
        color: "#ffffff",
        fontSize: toContainerWidth(30),
        lineHeight: toContainerWidth(44),
        fontWeight: 400,
        fontFamily: COLLAGE_FONT,
      }}
    >
      {tagline}
    </p>
    <span
      className="absolute"
      style={{
        left: `${toPercentX(49)}%`,
        top: `${toPercentY(1100)}%`,
        width: `${toPercentX(80)}%`,
        height: toContainerWidth(3),
        backgroundColor: "#ffffff",
      }}
    />
  </div>
);
