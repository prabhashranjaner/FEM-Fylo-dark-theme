import styled from "styled-components";
import {
  PresetEight,
  PresetFour,
  PresetNine,
  PresetOne,
  PresetTwo,
  Wrapper,
} from "../../styles/mixins";
import { media } from "../../styles/media";

export const SectionElStyle = styled.section`
  background-color: var(--col-navy-900);
  padding-top: 15rem;
`;

export const CardStyle = styled.div`
  ${Wrapper}
  background-color: var(--col-navy-850);
  padding: 4rem;
  border-radius: 9px;
  color: white;

  ${media.laptop} {
    width: 480px;
    position: relative;
    top: -300px;
  }

  ${media.desktop} {
    width: 86rem;
    padding: 8rem;
  }
`;
export const ContentWrapperStyle = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.6rem;
  text-align: center;
  margin-bottom: 3.2rem;

  h2 {
    ${PresetTwo}

    ${media.desktop} {
      ${PresetOne}
    }
  }

  p {
    ${PresetEight}
  }

  ${media.laptop} {
    gap: 2.4rem;
  }
`;

export const FormElStyle = styled.form`
  display: flex;
  flex-direction: column;
  align-items: center;

  ${media.desktop} {
    display: grid;
    grid-template-columns: 1fr 200px;
    gap: 2rem;
    align-items: flex-start;
  }
`;

export const InputWrapper = styled.div`
  width: 100%;
  height: 70px;
`;
export const InputElStyle = styled.input`
  flex-grow: 1;
  padding: 1.5rem 3.2rem;
  border-radius: 100px;
  outline-color: transparent;
  border: none;
  ${PresetEight}
  width: 100%;
`;

export const BtnText = styled.span`
  ${PresetFour}
  color: white;
`;

export const ErrorTextStyle = styled.p`
  ${PresetNine}
  color: var(--col-danger);
  margin-top: 5px;
  padding-inline: 1rem;
`;
