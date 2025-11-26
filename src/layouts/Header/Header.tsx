import { HeaderElStyle, LogoWrapperStyle, NavListStyle } from "./Header.style";
const Header = () => {
  return (
    <HeaderElStyle>
      <LogoWrapperStyle>
        <img src="/images/logo.svg" alt="logo" />
      </LogoWrapperStyle>

      <nav>
        <NavListStyle>
          <li>
            <a href="#">Features</a>
          </li>
          <li>
            <a href="#">Team</a>
          </li>
          <li>
            <a href="#">Sign in</a>
          </li>
        </NavListStyle>
      </nav>
    </HeaderElStyle>
  );
};

export default Header;
