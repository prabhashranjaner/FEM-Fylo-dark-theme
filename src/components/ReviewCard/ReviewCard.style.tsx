import styled from "styled-components";
import {
  PresetEight,
  PresetNine,
  PresetNineRegular,
  PresetTen,
} from "../../styles/mixins";
import { media } from "../../styles/media";

export const CardStyle = styled.div`
  width: 28rem;
  padding: 2.4rem;
  background-color: var(--col-navy-800);

  ${media.laptop} {
    width: 48rem;
    padding: 4rem;
  }

  ${media.laptop} {
    width: 36rem;
    padding: 3.2rem;
  }
`;

export const ContentStyle = styled.p`
  ${PresetNineRegular}
  margin-bottom: 1.6rem;

  ${media.laptop} {
    ${PresetEight}
    margin-bottom: 2.4rem;
  }
`;

export const FooterStyle = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;

export const AvatarStyle = styled.div`
  width: 2.4rem;
  height: 2.4rem;
  border-radius: 50%;
  overflow: hidden;
`;

export const DetailWrapperStyle = styled.div`
  margin-left: 1rem;
  h3 {
    ${PresetNine}
  }

  p {
    ${PresetTen}
  }
`;
