import styled from "styled-components";
import { media } from "../../styles/media";

export const ButtonStyle = styled.button<BtnPropsType>`
  padding-block: 1.5rem;
  background-image: var(--grad);
  border-radius: 100px;
  outline-color: transparent;
  cursor: pointer;
  transition: all 0.6s;
  background-color: var(--col-primary);
  width: ${(props) => (props.$isFull ? "100%" : "280px")};

  ${media.laptop} {
    padding-block: 1.85rem;
  }

  &:hover {
    background-image: none;
    background-color: var(--col-primary-dark);
  }
`;

type BtnPropsType = {
  $isFull?: boolean;
};
