import Image from "next/image";
import type { CSSProperties } from "react";
import { layerClass } from "./geometry";

/**
 * The photo is shaped by an image mask (`/service-photo-mask.png`): wherever
 * the mask is opaque the photo shows, elsewhere it is cut away. To change the
 * shape, swap the mask file (alpha channel, 912 x 1157).
 */
const PHOTO_MASK_URL = "/service-photo-mask.png";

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
      sizes="(max-width: 1024px) 90vw, 443px"
      className="object-cover"
      unoptimized
      priority
    />
  </div>
);
