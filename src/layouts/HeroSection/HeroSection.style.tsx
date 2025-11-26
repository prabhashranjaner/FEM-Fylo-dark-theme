import styled from "styled-components";
import {
  PresetEight,
  PresetFour,
  PresetOne,
  PresetSix,
  PresetThreeBold,
  PresetTwo,
  Wrapper,
} from "../../styles/mixins";
import { media } from "../../styles/media";

export const StyleElStyle = styled.section`
  ${Wrapper}
  margin-top: 5rem;
`;

export const ImageWrapperStyle = styled.div`
  margin-bottom: 5rem;

  ${media.desktop} {
    height: 53.4rem;
  }
`;

export const ContentWrapperStyle = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  color: white;
  text-align: center;
  padding: 1rem 2rem;

  h1 {
    ${PresetTwo}

    ${media.laptop} {
      ${PresetOne}
    }
  }

  P {
    ${PresetEight}

    ${media.laptop} {
      ${PresetSix}
    }
  }
`;

export const BtnTextStyle = styled.span`
  ${PresetFour}
  color: white;

  ${media.laptop} {
    ${PresetThreeBold}
  }
`;
