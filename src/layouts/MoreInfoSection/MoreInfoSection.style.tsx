import styled from "styled-components";
import {
  PresetEight,
  PresetOne,
  PresetSeven,
  PresetThreeBold,
  Wrapper,
} from "../../styles/mixins";
import { media } from "../../styles/media";

export const SectionElStyle = styled.section`
  ${Wrapper}
  margin-top: 16rem;

  ${media.laptop} {
    margin-top: 12rem;
  }

  ${media.desktop} {
    margin-top: 14rem;
    max-width: 128rem;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    align-items: center;
    gap: 5.6rem;
  }
`;

export const ImageWrapperStyle = styled.div`
  height: 24.5rem;
  margin-bottom: 4.8rem;

  ${media.laptop} {
    height: 46rem;
    margin-bottom: 7.2rem;
  }
`;

export const ContentWrapperStyle = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.6rem;
  p {
    ${PresetEight}
  }

  ${media.laptop} {
    gap: 2.4rem;

    p {
      ${PresetSeven}
    }
  }
`;

export const TitleStyle = styled.h2`
  ${PresetThreeBold}

  ${media.laptop} {
    ${PresetOne}
  }
`;

export const LinkStyle = styled.a`
  display: flex;
  align-items: center;
  gap: 1rem;
  text-decoration: underline;
  text-underline-offset: 5px;
  ${PresetEight}
  color: var(--col-primary);

  img {
    width: 12px;
    height: 12px;
    display: inline-block;
  }

  ${media.laptop} {
    ${PresetSeven}
  }
`;
