import { SectionElStyle } from "./FeatureSection.style";
import data from "../../data.json";
import FeatureCard from "../../components/FeatureCard/FeatureCard";

const FeatureSection = () => {
  return (
    <SectionElStyle>
      {data.features.map((feature) => (
        <FeatureCard key={feature.svg} feature={feature} />
      ))}
    </SectionElStyle>
  );
};

export default FeatureSection;
