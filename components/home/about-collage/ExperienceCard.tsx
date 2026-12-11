import type { ReactNode } from "react";
import { CountUp } from "./CountUp";
import {
  COLLAGE_FONT,
  layerClass,
  roundedPolygon,
  toContainerWidth,
  toPercentX,
  toPercentY,
} from "./geometry";

const CARD = { x: 394.5, y: 335.5, width: 156, height: 145 };
const CARD_CENTER_X = CARD.x + CARD.width / 2;

const CARD_CLIP = roundedPolygon([
  { x: CARD.x, y: CARD.y, r: 3 },
  { x: CARD.x + CARD.width, y: CARD.y, r: 3 },
  { x: CARD.x + CARD.width, y: CARD.y + CARD.height, r: 3 },
  { x: CARD.x, y: CARD.y + CARD.height, r: 3 },
]);

type CenteredTextProps = { centerX: number; top: number; children: ReactNode };

const CenteredText = ({ centerX, top, children }: CenteredTextProps) => (
  <div
    className="absolute text-center"
    style={{
      left: `${toPercentX(centerX)}%`,
      top: `${toPercentY(top)}%`,
      transform: "translateX(-50%)",
      whiteSpace: "pre-line",
    }}
  >
    {children}
  </div>
);

type ExperienceCardProps = { value: string; label: string };

export const ExperienceCard = ({ value, label }: ExperienceCardProps) => (
  <div className={layerClass}>
    <div
      className="absolute inset-0"
      style={{
        clipPath: CARD_CLIP,
        background:
          "linear-gradient(180deg, #2a58a0 0 63.3%, #2f6bce 63.3% 65.7%, #2a58a0 65.7% 100%)",
      }}
    />
    <CenteredText centerX={CARD_CENTER_X + 1.5} top={365.5}>
      <span
        style={{
          display: "block",
          color: "#ffffff",
          fontSize: toContainerWidth(46),
          lineHeight: toContainerWidth(46),
          fontWeight: 600,
          fontFamily: COLLAGE_FONT,
        }}
      >
        <CountUp value={value} />
      </span>
    </CenteredText>
    <CenteredText centerX={CARD_CENTER_X} top={416.75}>
      <span
        style={{
          display: "block",
          color: "#e4efff",
          fontSize: toContainerWidth(15),
          lineHeight: toContainerWidth(22.4),
          fontWeight: 400,
          fontFamily: COLLAGE_FONT,
        }}
      >
        {label}
      </span>
    </CenteredText>
  </div>
);
