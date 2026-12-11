import { GoalsCard } from "./GoalsCard";
import { PhotoLayer } from "./PhotoLayer";
import { TaglineCard } from "./TaglineCard";
import { TopRightShape } from "./TopRightShape";

/**
 * Services collage: four independent layers (photo, top-right shape, navy
 * tagline card, "Your Goals" card). Editing one file never moves the others.
 */
export type ServiceCollageProps = {
  image: string;
  imageAlt: string;
  tagline: string;
  goals: string;
};

const ServiceCollage = ({ image, imageAlt, tagline, goals }: ServiceCollageProps) => (
  <div
    className="relative aspect-[912/1157] w-full bg-white"
    style={{ containerType: "inline-size" }}
  >
    <PhotoLayer src={image} alt={imageAlt} />
    <TopRightShape />
    <TaglineCard tagline={tagline} />
    <GoalsCard text={goals} />
  </div>
);

export default ServiceCollage;
