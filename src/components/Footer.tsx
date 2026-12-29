import { SITE_CONTENT } from '../utils/siteContent';

export default function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="site-footer__inner page-container">
        <div className="site-footer__top">
          <a className="site-footer__logo" href="#top" aria-label={SITE_CONTENT.brand.footerName}>
            <img src="/neoflex-logo.png" alt={SITE_CONTENT.footer.logoAlt} />
          </a>

          <div className="site-footer__contacts">
            <a href={SITE_CONTENT.footer.phoneLink}>{SITE_CONTENT.footer.phone}</a>
            <a href={SITE_CONTENT.footer.emailLink}>{SITE_CONTENT.footer.email}</a>
          </div>
        </div>

        <nav className="site-footer__links" aria-label={SITE_CONTENT.footer.ariaLabel}>
          {SITE_CONTENT.footer.links.map((link) => (
            <a href="#footer" key={link}>
              {link}
            </a>
          ))}
        </nav>

        <p className="site-footer__cookies">{SITE_CONTENT.footer.cookies}</p>
      </div>
    </footer>
  );
}