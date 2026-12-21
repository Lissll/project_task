import { useRef } from 'react';

const news = [
  {
    image: '/demo1.jpg',
    alt: 'Золотая монета Ethereum',
    title: 'Ethereum just pulled off its final test run ahead of one of the most important events in crypto - CNBC',
    description: 'Ethereum is moving closer to adopting a proof-of-stake model for its network, which is less energy intensive.',
  },
  {
    image: '/demo2.jpg',
    alt: 'Джим Крамер в студии CNBC',
    title: "Jim Cramer explains what Wednesday's market action reveals about the state of inflation - CNBC Television",
    description: 'The “Mad Money” host gave his take on what the market action on Wednesday suggests about inflation’s outlook.',
  },
  {
    image: '/demo3.jpg',
    alt: 'Трейдер на фондовом рынке',
    title: "Dow futures tick higher after Wednesday's market rally - CNBC",
    description: 'Dow futures inched higher in overnight trading after all the major averages posted sharp gains on the day.',
  },
  {
    image: '/demo4.jpg',
    alt: 'Золотые монеты Bitcoin',
    title: "Bitcoin 'Might Rally Significantly'",
    description: 'Major coins rallied on the market as investors watched the latest changes in digital assets.',
  },
];

export default function PhotoCarousel() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const moveSlider = (direction: -1 | 1) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const card = slider.querySelector<HTMLElement>('.photo-carousel__item');
    if (!card) return;

    const gap = 48;
    slider.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: 'smooth',
    });
  };

  return (
    <section className="photo-carousel page-container" id="news" aria-label="Новости финансового мира">
      <div className="photo-carousel__heading">
        <h2>Current news from the world of finance</h2>
        <p>
          We update the news feed every 15 minutes. You can learn more by clicking on the news you are interested in.
        </p>
      </div>

      <div className="photo-carousel__viewport">
        <div className="photo-carousel__track" ref={sliderRef}>
          {news.map((item) => (
            <article className="photo-carousel__item" key={item.image}>
              <img src={item.image} alt={item.alt} loading="lazy" />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="photo-carousel__controls">
        <button type="button" onClick={() => moveSlider(-1)} aria-label="Предыдущие новости">
          <img src="/icons/arrow-left.svg" aria-hidden="true" width="25" height="25" />
        </button>
        <button type="button"  onClick={() => moveSlider(1)} aria-label="Следующие новости">
          <img src="/icons/arrow-right.svg" aria-hidden="true" width="25" height="25" />
        </button>
      </div>
    </section>
  );
}