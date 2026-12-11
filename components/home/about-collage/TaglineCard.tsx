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
  { x: 3.5, y: 318.3, r: 8 },
  { x: 186, y: 524.8, r: 7 },
  { x: 3.5, y: 524.8, r: 24 },
]);

type TaglineCardProps = { tagline: string };

export const TaglineCard = ({ tagline }: TaglineCardProps) => (
  <div className={layerClass}>
    <div
      className="absolute inset-0"
      style={{ clipPath: TAGLINE_CARD_CLIP, backgroundColor: "#2f61b1" }}
    />
    <p
      style={{
        ...placeText(27, 418.3),
        color: "#d6ebff",
        fontSize: toContainerWidth(14),
        lineHeight: toContainerWidth(21.4),
        fontWeight: 400,
        fontFamily: COLLAGE_FONT,
      }}
    >
      {tagline}
    </p>
    <span
      className="absolute"
      style={{
        left: `${toPercentX(27)}%`,
        top: `${toPercentY(493)}%`,
        width: `${toPercentX(35)}%`,
        height: toContainerWidth(2),
        backgroundColor: "#8fc3ff",
      }}
    />
  </div>
);
