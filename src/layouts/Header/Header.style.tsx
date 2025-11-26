import styled from "styled-components";
import {
  PresetThreeBold,
  PresetThreeRegular,
  Wrapper,
} from "../../styles/mixins";
import { media } from "../../styles/media";

export const HeaderElStyle = styled.header`
  ${Wrapper}

  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-block: 2.5rem;
`;

export const LogoWrapperStyle = styled.div`
  width: 10rem;

  ${media.laptop} {
    width: 12rem;
  }
  ${media.desktop} {
    width: 15rem;
  }
`;

export const NavListStyle = styled.ul`
  display: flex;
  align-items: center;
  gap: 1.5rem;

  a {
    ${PresetThreeRegular}
    transition: all .3s;
    color: white;
    margin-inline: 0.5rem;

    &:hover {
      ${PresetThreeBold}
    }
  }

  ${media.laptop} {
    gap: 2rem;
  }
  ${media.desktop} {
    gap: 2.5rem;
  }
`;
