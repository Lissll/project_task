const cardImages = [
  { src: '/cardImage1.png', alt: 'Первый вариант банковской карты NeoBank' },
  { src: '/cardImage2.png', alt: 'Второй вариант банковской карты NeoBank' },
  { src: '/cardImage3.png', alt: 'Третий вариант банковской карты NeoBank' },
  { src: '/cardImage4.png', alt: 'Четвёртый вариант банковской карты NeoBank' },
];

export default function HeroSection() {
  return (
    <section className="hero page-container" id="cards">
      <div className="hero__content">
        <h1 className="hero__title">
          Choose the design you like and apply for card right now
        </h1>
        <a className="primary-button" href="#features">
          Choose the card
        </a>
      </div>
      <div className="hero__cards" aria-label="Варианты банковских карт">
        {cardImages.map((card) => (
          <div className="hero__card" key={card.src}>
            <img src={card.src} alt={card.alt} />
          </div>
        ))}
      </div>
    </section>
  );
}