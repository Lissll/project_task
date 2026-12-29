import { useCallback, useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { SITE_CONTENT, type Direction } from '../utils/siteContent';
import Loader from './Loader';

interface NewsArticle {
  urlToImage: string | null;
  title: string;
  url: string;
  description: string;
}

interface NewsApiResponse {
  status: string;
  articles: {
    urlToImage?: string | null;
    title?: string | null;
    url?: string | null;
    description?: string | null;
  }[];
}

const NEWS_API_URL = 'https://newsapi.org/v2/top-headlines';
const NEWS_PAGE_SIZE = 100;
const SLIDER_STEP = 500;

let newsRequest: Promise<NewsArticle[]> | null = null;

function cleanDescription(value: string | null | undefined): string {
  if (!value) return '';

  const document = new DOMParser().parseFromString(value, 'text/html');

  document.querySelectorAll('script, style').forEach((element) => {
    element.remove();
  });

  return (document.body.textContent || '').replace(/\s+/g, ' ').trim();
}

function isValidImageUrl(value: string | null | undefined): value is string {
  if (!value) return false;

  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

function isNewsApiResponse(data: unknown): data is NewsApiResponse {
  if (typeof data !== 'object' || data === null) return false;

  if (!('status' in data) || !('articles' in data)) return false;

  return data.status === 'ok' && Array.isArray(data.articles);
}

async function getNews(apiKey: string): Promise<NewsArticle[]> {
  const response = await axios.get<unknown>(NEWS_API_URL, {
    params: {
      country: 'us',
      category: 'business',
      pageSize: NEWS_PAGE_SIZE,
      apiKey,
    },
  });

  if (!isNewsApiResponse(response.data)) {
    throw new Error('Некорректный ответ NewsAPI');
  }

  return response.data.articles
    .filter(
      (article) =>
        typeof article.title === 'string' &&
        article.title.trim() !== '' &&
        typeof article.url === 'string' &&
        /^https?:\/\//i.test(article.url),
    )
    .map((article) => ({
      title: article.title!.trim(),
      url: article.url!,
      urlToImage: isValidImageUrl(article.urlToImage)
        ? article.urlToImage
        : null,
      description: cleanDescription(article.description),
    }));
}

function NewsImage({ src }: { src: string | null }) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className="photo-carousel__image-placeholder"
        aria-label={SITE_CONTENT.news.imageUnavailable}>
        {SITE_CONTENT.news.imagePlaceholder}
      </div>
    );
  }

  return (
    <img
      src={src} loading="lazy" onError={() => setHasError(true)}/>
  );
}

export default function PhotoCarousel() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const [news, setNews] = useState<NewsArticle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(false);

  const updateSliderButtons = useCallback(() => {
    const slider = sliderRef.current;

    if (!slider) return;

    const maxScroll = slider.scrollWidth - slider.clientWidth;

    setIsAtStart(slider.scrollLeft <= 1);
    setIsAtEnd(
      maxScroll <= 1 || slider.scrollLeft >= maxScroll - 1,
    );
  }, []);

  useEffect(() => {
    let isActive = true;

    const loadNews = async () => {
      const apiKey = import.meta.env.VITE_NEWS_API_KEY;

      if (!apiKey) {
        setError(SITE_CONTENT.news.apiKeyError);
        setIsLoading(false);
        return;
      }

      try {
        if (!newsRequest) {
          newsRequest = getNews(apiKey);
        }

        const articles = await newsRequest;
        if (!isActive) return;

        setNews(articles);
        setError('');
      } catch {
        newsRequest = null;

        if (isActive) {
          setError(SITE_CONTENT.news.error);
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    void loadNews();

    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    updateSliderButtons();

    const slider = sliderRef.current;

    if (!slider) return;

    slider.addEventListener('scroll', updateSliderButtons);
    window.addEventListener('resize', updateSliderButtons);

    return () => {
      slider.removeEventListener('scroll', updateSliderButtons);
      window.removeEventListener('resize', updateSliderButtons);
    };
  }, [news, updateSliderButtons]);

  const moveSlider = (direction: Direction) => {
    const slider = sliderRef.current;

    if (!slider) return;

    const card = slider.querySelector<HTMLElement>(
      '.photo-carousel__item',
    );

    if (!card) return;

    const isMobile = window.matchMedia(
      '(max-width: 600px)',
    ).matches;

    const gap = parseFloat(
      getComputedStyle(slider).columnGap,
    ) || 0;

    const step = isMobile
      ? card.offsetWidth + gap
      : SLIDER_STEP;

    slider.scrollBy({
      left: direction * step,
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

      {isLoading && (
        <Loader label={SITE_CONTENT.news.loading} />
        )}

      {!isLoading && error && (
        <p className="photo-carousel__state" role="alert">
          {error}
        </p>
      )}

      {!isLoading && news.length > 0 && (
        <>
          <div className="photo-carousel__viewport">
            <div className="photo-carousel__track" ref={sliderRef}>
              {news.map((item) => (
                <article
                  className="photo-carousel__item"
                  key={item.url}
                >
                  <NewsImage src={item.urlToImage} />

                  <a
                    className="photo-carousel__title-link"
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <h3>{item.title}</h3>
                  </a>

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
              disabled={isAtStart}
            >
              <img
                src="/icons/arrow-left.svg" width="25" height="25"
              />
            </button>

            <button
              type="button"
              onClick={() => moveSlider(1)}
              aria-label={SITE_CONTENT.news.next}
              disabled={isAtEnd}
            >
              <img
                src="/icons/arrow-right.svg" width="25" height="25"
              />
            </button>
          </div>
        </>
      )}
    </section>
  );
}