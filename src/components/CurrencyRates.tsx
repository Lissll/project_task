import { useEffect, useState } from 'react';
import axios from 'axios';
import { CURRENCY_CODES, SITE_CONTENT } from '../utils/siteContent';
import Loader from './Loader';

interface CurrencyResponse {
  rates: Record<string, number | string>;
}

interface CurrencyRate {
  code: string;
  value: number;
}

const UPDATE_INTERVAL = 15 * 60 * 1000;

function isCurrencyResponse(
  data: unknown,
  quoteCurrency: string,
): data is CurrencyResponse {
  if (typeof data !== 'object' || data === null || !('rates' in data)) {
    return false;
  }

  const rates = data.rates;

  if (typeof rates !== 'object' || rates === null) {
    return false;
  }

  const key = quoteCurrency.toLowerCase();

  if (!(key in rates)) {
    return false;
  }

  const value = (rates as Record<string, unknown>)[key];

  if (typeof value !== 'number' && typeof value !== 'string') {
    return false;
  }

  const numericValue = Number(value);

  return Number.isFinite(numericValue) && numericValue > 0;
}

async function getCurrencyRate(currency: string): Promise<CurrencyRate> {
  const quote = SITE_CONTENT.currency.quoteCurrency;

  const response = await axios.get<unknown>(
    SITE_CONTENT.currency.apiUrl,
    {
      params: {
        base: currency,
        quote,
      },
    },
  );

  if (!isCurrencyResponse(response.data, quote)) {
    throw new Error(`Некорректный ответ для валюты ${currency}`);
  }

  return {
    code: currency,
    value: Number(response.data.rates[quote.toLowerCase()]),
  };
}

export default function CurrencyRates() {
  const [rates, setRates] = useState<CurrencyRate[]>([]);
  const [updatedAt, setUpdatedAt] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isActive = true;

    const loadRates = async () => {
      if (isActive) setIsLoading(true);

      try {
        const currencyRates = await Promise.all(
          CURRENCY_CODES.map((currency) =>
            getCurrencyRate(currency),
          ),
        );

        if (!isActive) return;

        setRates(currencyRates);

        setUpdatedAt(
          new Date().toLocaleTimeString('ru-RU', {
            hour: '2-digit',
            minute: '2-digit',
            timeZone: 'Europe/Moscow',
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

        <p className="currency-section__label">
          {SITE_CONTENT.currency.label}
        </p>

        {isLoading && (
          <Loader label={SITE_CONTENT.currency.loading} />
        )}

        {!isLoading && error && (
          <p
            className="currency-section__state currency-section__state--error"
            role="alert"
          >
            {error}
          </p>
        )}

        {!isLoading && !error && (
          <div className="currency-section__rates">
            {rates.map((rate) => (
              <div
                className="currency-section__rate"
                key={rate.code}
              >
                <span>{rate.code}:</span>
                <strong>{rate.value.toFixed(2)}</strong>
              </div>
            ))}
          </div>
        )}

        <img
          className="currency-section__bank" src="/icons/temple.svg" aria-hidden="true"/>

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