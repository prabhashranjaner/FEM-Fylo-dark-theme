import styled from "styled-components";
import { media } from "../../styles/media";
import { Wrapper } from "../../styles/mixins";

export const SectionElStyle = styled.section`
  ${Wrapper}
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
  align-items: center;
  margin-top: 15rem;

  ${media.laptop} {
    padding-bottom: 30rem;
  }

  ${media.desktop} {
    max-width: 128rem;
    flex-direction: row;
    gap: 4rem;
    margin-top: 12rem;
    justify-content: center;
  }
`;
