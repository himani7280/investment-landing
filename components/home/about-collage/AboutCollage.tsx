import { ExperienceCard } from "./ExperienceCard";
import { PhotoLayer } from "./PhotoLayer";
import { TaglineCard } from "./TaglineCard";
import { TopRightShape } from "./TopRightShape";

/**
 * About collage: four independent layers, each with its own `clip-path`.
 * Editing one file never moves or resizes the others.
 */
export type AboutCollageProps = {
  image: string;
  imageAlt: string;
  tagline: string;
  experienceValue: string;
  experienceLabel: string;
};

const AboutCollage = ({
  image,
  imageAlt,
  tagline,
  experienceValue,
  experienceLabel,
}: AboutCollageProps) => (
  <div
    className="relative mx-auto aspect-[594/530] w-full max-w-[594px] bg-white"
    style={{ containerType: "inline-size" }}
  >
    <PhotoLayer src={image} alt={imageAlt} />
    <TopRightShape />
    <TaglineCard tagline={tagline} />
    <ExperienceCard value={experienceValue} label={experienceLabel} />
  </div>
);

export default AboutCollage;
