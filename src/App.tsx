import {
  FeatureSection,
  Footer,
  FormSection,
  Header,
  HeroSection,
  MoreInfoSection,
  ReviewSection,
} from "./layouts";
import GlobalStyle from "./styles/GlobalStyle";

function App() {
  return (
    <>
      <GlobalStyle />
      <Header />
      <main>
        <HeroSection />
        <FeatureSection />
        <MoreInfoSection />
        <ReviewSection />
        <FormSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
