const footerLinks = [
  'About bank',
  'Ask a Question',
  'Quality of service',
  'Requisites',
  'Press center',
  'Bank career',
  'Investors',
  'Analytics',
  'Business and processes',
  'Compliance and business ethics',
];

export default function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="site-footer__inner page-container">
        <div className="site-footer__top">
          <a className="site-footer__logo" href="#top" aria-label="Neoflex">
            <img src="/neoflex-logo.png" alt="Neoflex" />
          </a>
          <div className="site-footer__contacts">
            <a href="tel:+74959842513">+7 (495) 984 25 13</a>
            <a href="mailto:info@neoflex.ru">info@neoflex.ru</a>
          </div>
        </div>

        <nav className="site-footer__links" aria-label="Ссылки в подвале">
          {footerLinks.map((link) => (
            <a href="#footer" key={link}>
              {link}
            </a>
          ))}
        </nav>

        <p className="site-footer__cookies">
          We use cookies to personalize our services and improve the user experience of our website. Cookies are small files containing information about previous visits to a website. If you do not want to use cookies, please change your browser settings.
        </p>
      </div>
    </footer>
  );
}