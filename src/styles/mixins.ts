import { css } from "styled-components";
import { media } from "./media";

export const PresetOne = css`
  font-family: var(--font-head);
  font-size: 4rem;
  font-weight: 700;
`;

export const PresetTwo = css`
  font-family: var(--font-head);
  font-size: 2rem;
  font-weight: 700;
`;

export const PresetThreeBold = css`
  font-family: var(--font-head);
  font-size: 1.6rem;
  font-weight: 700;
`;

export const PresetThreeRegular = css`
  font-family: var(--font-head);
  font-size: 1.6rem;
  font-weight: 400;
`;

export const PresetFour = css`
  font-family: var(--font-head);
  font-size: 1.4rem;
  font-weight: 700;
`;

export const PresetFive = css`
  font-family: var(--font-para);
  font-size: 1.2rem;
  font-weight: 400;
`;

export const PresetSix = css`
  font-family: var(--font-head);
  font-size: 2rem;
  font-weight: 400;
  line-height: 1.5;
`;

export const PresetSeven = css`
  font-family: var(--font-head);
  font-size: 1.6rem;
  font-weight: 400;
  line-height: 1.5;
`;

export const PresetEight = css`
  font-family: var(--font-head);
  font-size: 1.4rem;
  font-weight: 400;
  line-height: 1.5;
`;

export const PresetNine = css`
  font-family: var(--font-head);
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.5;
  letter-spacing: 0.5px;
`;

export const PresetNineRegular = css`
  font-family: var(--font-head);
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.8;
  letter-spacing: 0.5px;
`;

export const PresetTen = css`
  font-family: var(--font-head);
  font-size: 0.7rem;
  font-weight: 400;
  line-height: 1.5;
  letter-spacing: 0.5px;
`;

export const Wrapper = css`
  max-width: 128rem;
  width: 90vw;
  margin-inline: auto;
  padding-inline: 1.5rem;

  ${media.laptop} {
    max-width: 72rem;
  }

  ${media.laptop} {
    max-width: 90rem;
  }
`;
