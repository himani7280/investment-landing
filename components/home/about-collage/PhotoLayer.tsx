import Image from "next/image";
import type { CSSProperties } from "react";
import { layerClass } from "./geometry";

/**
 * The photo is shaped by an image mask (`/about-photo-mask.png`): wherever the
 * mask is opaque the photo shows, elsewhere it is cut away. That produces the
 * rounded frame, the three diagonal notches and the gap above the bottom-left
 * card. To change the shape, swap the mask file (alpha channel, 594 x 530).
 */
const PHOTO_MASK_URL = "/about-photo-mask.png";

const maskStyle: CSSProperties = {
  maskImage: `url(${PHOTO_MASK_URL})`,
  maskSize: "100% 100%",
  maskRepeat: "no-repeat",
  WebkitMaskImage: `url(${PHOTO_MASK_URL})`,
  WebkitMaskSize: "100% 100%",
  WebkitMaskRepeat: "no-repeat",
};

type PhotoLayerProps = { src: string; alt: string };

export const PhotoLayer = ({ src, alt }: PhotoLayerProps) => (
  <div className={layerClass} style={maskStyle}>
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(min-width: 1024px) 594px, 100vw"
      className="object-cover"
      unoptimized
      priority
    />
  </div>
);
