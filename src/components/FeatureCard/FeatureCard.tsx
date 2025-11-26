import type { FeatureType } from "../../types";
import {
  ContentStyle,
  ImageWrapperStyle,
  TitleStyle,
  WrapperStyle,
} from "./FeatureCard.style";

const FeatureCard = ({ feature }: PropsType) => {
  return (
    <WrapperStyle>
      <ImageWrapperStyle>
        <img alt={feature.title} src={feature.svg} />
      </ImageWrapperStyle>

      <TitleStyle>{feature.title}</TitleStyle>

      <ContentStyle>{feature.content}</ContentStyle>
    </WrapperStyle>
  );
};

export default FeatureCard;

type PropsType = {
  feature: FeatureType;
};
