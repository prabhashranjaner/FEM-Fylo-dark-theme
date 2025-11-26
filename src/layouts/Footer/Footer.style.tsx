import styled from "styled-components";
import { PresetSeven, Wrapper } from "../../styles/mixins";
import { media } from "../../styles/media";

export const FooterElStyle = styled.footer`
  background-color: var(--col-navy-900);
  padding-block: 6rem;
`;

export const FooterWrapper = styled.div`
  ${Wrapper}

  ${media.laptop} {
    position: relative;
    top: -200px;
  }
`;

export const LogoWrapper = styled.div`
  width: 120px;
  ${media.laptop} {
    width: 150px;
  }
`;

export const AddressElStyle = styled.address`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-top: 4rem;
  ${PresetSeven}

  a {
    color: white;
  }

  ${media.desktop} {
    flex-direction: row;
    gap: 4rem;
  }
`;

export const AddressItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1.5rem;
  img {
    width: 16px;
    height: 16px;
  }
`;

export const NavList = styled.ul`
  margin-top: 6rem;
  li {
    margin-bottom: 1.5rem;
    ${PresetSeven}
  }

  ${media.desktop} {
    display: flex;
    flex-direction: row;
    gap: 4rem;
  }
`;
