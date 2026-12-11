import {
  COLLAGE_FONT,
  layerClass,
  placeText,
  toContainerWidth,
  toPercentX,
  toPercentY,
} from "./geometry";

type GoalsCardProps = { text: string };

/** White card in the bottom-right corner (the white itself is the page background). */
export const GoalsCard = ({ text }: GoalsCardProps) => (
  <div className={layerClass}>
    <p
      style={{
        ...placeText(648, 997),
        color: "#17294f",
        fontSize: toContainerWidth(29),
        lineHeight: toContainerWidth(42),
        fontWeight: 600,
        fontFamily: COLLAGE_FONT,
      }}
    >
      {text}
    </p>
    <span
      className="absolute"
      style={{
        left: `${toPercentX(649)}%`,
        top: `${toPercentY(1109)}%`,
        width: `${toPercentX(81)}%`,
        height: toContainerWidth(3),
        backgroundColor: "#17294f",
      }}
    />
  </div>
);
