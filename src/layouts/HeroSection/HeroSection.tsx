import Button from "../../components/Button/Button";
import {
  BtnTextStyle,
  ContentWrapperStyle,
  ImageWrapperStyle,
  StyleElStyle,
} from "./HeroSection.style";

const HeroSection = () => {
  return (
    <StyleElStyle>
      <ImageWrapperStyle>
        <img alt="intro illustration" src="/images/illustration-intro.png" />
      </ImageWrapperStyle>

      <ContentWrapperStyle>
        <h1>All your files in one secure location, accessible anywhere</h1>

        <p>
          Fylo stores all your most important files in one secure location.
          Access them wherever you need, share and collaborate with friends,
          family, and co-workers
        </p>

        <Button>
          <BtnTextStyle>Get Started</BtnTextStyle>
        </Button>
      </ContentWrapperStyle>
    </StyleElStyle>
  );
};

export default HeroSection;
