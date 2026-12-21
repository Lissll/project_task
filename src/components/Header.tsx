const navigation = [
  { label: 'Credit card', href: '#cards' },
  { label: 'Product', href: '#features' },
  { label: 'Account', href: '#rates' },
  { label: 'Resources', href: '#news' },
];

export default function Header() {
  return (
    <header className="site-header" id="top">
      <div className="site-header__inner page-container">
        <a className="site-header__logo" href="#top">
          NeoBank
        </a>
        <nav className="site-header__nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a className="site-header__link" href={item.href} key={item.label}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-button" href="#cards">
          Online Bank
        </a>
      </div>
    </header>
  );
}