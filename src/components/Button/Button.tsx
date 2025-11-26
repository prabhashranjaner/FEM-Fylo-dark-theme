import { type ReactNode } from "react";
import { ButtonStyle } from "./Button.style";

const Button = ({ children, isFull = false }: PropsType) => {
  return <ButtonStyle $isFull={isFull}>{children}</ButtonStyle>;
};

export default Button;

type PropsType = {
  children: ReactNode;
  isFull?: boolean;
};
