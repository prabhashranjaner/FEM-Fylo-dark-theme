import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
:root {
  --col-danger: hsl(0, 100%, 63%);
  --col-gray: hsl(0 0% 75%);
  --col-primary: hsl(176, 68%, 64%);
  --col-primary-dark: hsl(186 61% 72%);

  --col-navy-50: hsl(222 36% 91%);
  --col-navy-800: hsl(219, 30%, 18%);
  --col-navy-850: hsl(217 28% 15%);
  --col-navy-900: hsl(218, 28%, 13%);
  --col-navy-950: hsl(217, 28%, 15%);

  --grad: linear-gradient(to right, hsl(176, 68%, 64%), hsl(198, 60%, 50%));

  --font-head: "Raleway", sans-serif;
  --font-body:"Open Sans", sans-serif;


}


*,*::after, *::before{
  padding:0;
  margin: 0;
  box-sizing: border-box;
  font-family: inherit;

}

html{
  font-size: 62.5%;
}

body{
  min-height: 100dvh;
  background-color: var(--col-navy-850);
  line-height: 1.4;
  color: white;

}


li{
  list-style: none;

}

a{
  text-decoration: none;
}

img,svg{
  width: 100%;
  height: 100%;
  object-fit: contain;
}



`;

export default GlobalStyle;
