import { useRef } from 'react';
import { NEWS_ITEMS, SITE_CONTENT, type Direction } from '../utils/siteContent';

const SLIDER_GAP = 48;

export default function PhotoCarousel() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const moveSlider = (direction: Direction) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const card = slider.querySelector<HTMLElement>('.photo-carousel__item');
    if (!card) return;

    slider.scrollBy({
      left: direction * (card.offsetWidth + SLIDER_GAP),
      behavior: 'smooth',
    });
  };

  return (
    <section
      className="photo-carousel page-container"
      id="news"
      aria-label={SITE_CONTENT.news.ariaLabel}
    >
      <div className="photo-carousel__heading">
        <h2>{SITE_CONTENT.news.title}</h2>
        <p>{SITE_CONTENT.news.description}</p>
      </div>

      <div className="photo-carousel__viewport">
        <div className="photo-carousel__track" ref={sliderRef}>
          {NEWS_ITEMS.map((item) => (
            <article className="photo-carousel__item" key={item.image}>
              <img src={item.image} alt={item.alt} loading="lazy" />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="photo-carousel__controls">
        <button
          type="button"
          onClick={() => moveSlider(-1)}
          aria-label={SITE_CONTENT.news.previous}
        >
          <img
            src="/icons/arrow-left.svg"
            aria-hidden="true"
            width="25"
            height="25"
          />
        </button>

        <button
          type="button"
          onClick={() => moveSlider(1)}
          aria-label={SITE_CONTENT.news.next}
        >
          <img
            src="/icons/arrow-right.svg"
            aria-hidden="true"
            width="25"
            height="25"
          />
        </button>
      </div>
    </section>
  );
}