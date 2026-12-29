import { SITE_CONTENT } from '../utils/siteContent';

export default function Header() {
  return (
    <header className="site-header" id="top">
      <div className="site-header__inner page-container">
        <a className="site-header__logo" href="#top">
          {SITE_CONTENT.brand.name}
        </a>

        <nav
          className="site-header__nav"
          aria-label={SITE_CONTENT.header.navigationLabel}
        >
          {SITE_CONTENT.header.navigation.map((item) => (
            <a className="site-header__link" href={item.href} key={item.label}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="header-button" href="#cards">
          {SITE_CONTENT.header.onlineBank}
        </a>
      </div>
    </header>
  );
}