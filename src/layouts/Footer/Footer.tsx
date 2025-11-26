import {
  AddressElStyle,
  AddressItem,
  FooterElStyle,
  FooterWrapper,
  LogoWrapper,
  NavList,
} from "./Footer.style";

const Footer = () => {
  return (
    <FooterElStyle>
      <FooterWrapper>
        <LogoWrapper>
          <img alt="logo" src="/images/logo.svg" />
        </LogoWrapper>
        <AddressElStyle>
          <AddressItem>
            <img alt="address" src="/images/icon-location.svg" />

            <p>
              {" "}
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua
            </p>
          </AddressItem>

          <div>
            <AddressItem>
              <img alt="phone" src="/images/icon-phone.svg" />
              <a href="tel:15431234567">+1-543-123-4567</a>
            </AddressItem>

            <AddressItem>
              <img alt="email" src="/images/icon-email.svg" />
              <a href="mailto:example@fylo.com">example@fylo.com</a>
            </AddressItem>
          </div>
        </AddressElStyle>

        <nav>
          <NavList>
            <div>
              <li>About Us</li>
              <li>Jobs</li>
              <li>Press</li>
              <li>Blog</li>
            </div>
            <div>
              <li>Contact Us</li>
              <li>Terms</li>
              <li>Privacy</li>
            </div>
          </NavList>
        </nav>
      </FooterWrapper>
    </FooterElStyle>
  );
};

export default Footer;
