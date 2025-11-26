import styled from "styled-components";
import { Wrapper } from "../../styles/mixins";
import { media } from "../../styles/media";

export const SectionElStyle = styled.section`
  ${Wrapper}
  display: grid;
  gap: 8rem;
  margin-top: 8rem;

  ${media.laptop} {
    grid-template-columns: repeat(2, 1fr);
    max-width: 72rem;
    gap: 8rem;
    margin-top: 14.6rem;
  }

  ${media.laptop} {
    max-width: 90rem;
  }
`;
