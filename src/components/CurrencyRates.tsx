import { useEffect, useState } from 'react';
import axios from 'axios';
import { CURRENCY_CODES, SITE_CONTENT } from '../utils/siteContent';

interface CurrencyResponse {
  rates: {
    rub: number | string;
  };
}

interface CurrencyRate {
  code: string;
  value: number;
}

const UPDATE_INTERVAL = 15 * 60 * 1000;

function isCurrencyResponse(data: unknown): data is CurrencyResponse {
  if (typeof data !== 'object' || data === null || !('rates' in data)) {
    return false;
  }

  const rates = data.rates;

  if (typeof rates !== 'object' || rates === null || !('rub' in rates)) {
    return false;
  }

  const value = rates.rub;

  if (typeof value !== 'number' && typeof value !== 'string') {
    return false;
  }

  const numericValue = Number(value);

  return Number.isFinite(numericValue) && numericValue > 0;
}

export default function CurrencyRates() {
  const [rates, setRates] = useState<CurrencyRate[]>([]);
  const [updatedAt, setUpdatedAt] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isActive = true;

    const loadRates = async () => {
      try {
        const responses = await Promise.all(
          CURRENCY_CODES.map((currency) =>
            axios.get<unknown>(SITE_CONTENT.currency.apiUrl, {
              params: {
                base: currency,
                quote: SITE_CONTENT.currency.quoteCurrency,
              },
            }),
          ),
        );

        const currencyRates = responses.map((response, index) => {
          if (!isCurrencyResponse(response.data)) {
            throw new Error('Некорректный формат ответа сервера');
          }

          return {
            code: CURRENCY_CODES[index],
            value: Number(response.data.rates.rub),
          };
        });

        if (!isActive) return;

        setRates(currencyRates);
        setUpdatedAt(
          new Date().toLocaleTimeString('ru-RU', {
            hour: '2-digit',
            minute: '2-digit',
          }),
        );
        setError('');
      } catch {
        if (isActive) {
          setError(SITE_CONTENT.currency.error);
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    void loadRates();

    const intervalId = window.setInterval(() => {
      void loadRates();
    }, UPDATE_INTERVAL);

    return () => {
      isActive = false;
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <section className="currency-section page-container" id="rates">
      <div className="currency-section__panel">
        <div className="currency-section__top">
          <h2>{SITE_CONTENT.currency.title}</h2>
          <p>
            {SITE_CONTENT.currency.updateInterval}
            {updatedAt ? `, ${updatedAt} MSK` : ''}
          </p>
        </div>

        <p className="currency-section__label">{SITE_CONTENT.currency.label}</p>

        {isLoading && (
          <p className="currency-section__state">{SITE_CONTENT.currency.loading}</p>
        )}

        {!isLoading && error && (
          <p className="currency-section__state currency-section__state--error">
            {error}
          </p>
        )}

        {!isLoading && !error && (
          <div className="currency-section__rates">
            {rates.map((rate) => (
              <div className="currency-section__rate" key={rate.code}>
                <span>{rate.code}:</span>
                <strong>{rate.value.toFixed(2)}</strong>
              </div>
            ))}
          </div>
        )}

        <img
          className="currency-section__bank"
          src="/icons/temple.svg"
          alt=""
          aria-hidden="true"
        />

        <a
          className="currency-section__all"
          href={SITE_CONTENT.currency.apiUrl}
          target="_blank"
          rel="noreferrer"
        >
          {SITE_CONTENT.currency.allCourses}
        </a>
      </div>
    </section>
  );
}