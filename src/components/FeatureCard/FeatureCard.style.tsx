import styled from "styled-components";
import { PresetEight, PresetTwo } from "../../styles/mixins";
import { media } from "../../styles/media";

export const WrapperStyle = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

export const ImageWrapperStyle = styled.div`
  width: 8rem;
  height: 8rem;
  margin-bottom: 2.4rem;

  ${media.laptop} {
    margin-bottom: 2.8rem;
  }
`;

export const TitleStyle = styled.h2`
  ${PresetTwo}
  margin-bottom: .8rem;
`;

export const ContentStyle = styled.p`
  ${PresetEight}
  width: 80%;
`;
