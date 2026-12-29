import { SITE_CONTENT } from '../utils/siteContent';

export default function HeroSection() {
  return (
    <section className="hero page-container" id="cards">
      <div className="hero__content">
        <h1 className="hero__title">{SITE_CONTENT.hero.title}</h1>

        <a className="primary-button" href="#features">
          {SITE_CONTENT.hero.button}
        </a>
      </div>

      <div className="hero__cards" aria-label={SITE_CONTENT.hero.cardsLabel}>
        {SITE_CONTENT.hero.cards.map((card) => (
          <div className="hero__card" key={card.src}>
            <img src={card.src} alt={card.alt} />
          </div>
        ))}
      </div>
    </section>
  );
}