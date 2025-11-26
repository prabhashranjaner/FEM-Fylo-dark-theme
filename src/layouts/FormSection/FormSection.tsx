import {
  BtnText,
  CardStyle,
  ContentWrapperStyle,
  ErrorTextStyle,
  FormElStyle,
  InputElStyle,
  InputWrapper,
  SectionElStyle,
} from "./FormSection.style";
import Button from "../../components/Button/Button";
import { useState, type FormEvent } from "react";

const FormSection = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (!email) return setError("Enter Email");
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    const isValid = email.match(regex);

    if (!isValid) return setError("Enter a valid email");

    setEmail("");
  }
  return (
    <SectionElStyle>
      <CardStyle>
        <ContentWrapperStyle>
          <h2>Get early access today</h2>
          <p>
            t only takes a minute to sign up and our free starter tier is
            extremely generous. If you have any questions, our support team
            would be happy to help you.
          </p>
        </ContentWrapperStyle>

        <FormElStyle onSubmit={handleSubmit}>
          <InputWrapper>
            <InputElStyle
              type="text"
              placeholder="email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setError("")}
            />
            {error && <ErrorTextStyle>{error}</ErrorTextStyle>}
          </InputWrapper>
          <Button isFull={true}>
            <BtnText>Get Started For Free</BtnText>
          </Button>
        </FormElStyle>
      </CardStyle>
    </SectionElStyle>
  );
};

export default FormSection;
