import {
  ContentWrapperStyle,
  ImageWrapperStyle,
  LinkStyle,
  SectionElStyle,
  TitleStyle,
} from "./MoreInfoSection.style";

const MoreInfoSection = () => {
  return (
    <SectionElStyle>
      <ImageWrapperStyle>
        <img
          src="/images/illustration-stay-productive.png"
          alt="stay productive illustration"
        />
      </ImageWrapperStyle>
      <ContentWrapperStyle>
        <TitleStyle>Stay productive, wherever you are</TitleStyle>
        <p>
          Never let location be an issue when accessing your files. Fylo has you
          covered for all of your file storage needs.{" "}
        </p>

        <p>
          Securely share files and folders with friends, family and colleagues
          for live collaboration. No email attachments required.
        </p>

        <LinkStyle>
          <span>See how Fylo works</span>
          <img alt="" aria-hidden="true" src="/images/icon-arrow.svg" />
        </LinkStyle>
      </ContentWrapperStyle>
    </SectionElStyle>
  );
};

export default MoreInfoSection;
