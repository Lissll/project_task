import { useEffect, useState } from 'react';
import axios from 'axios';

interface CurrencyResponse {
  rates: {
    rub: number | string;
  };
}

interface CurrencyRate {
  code: string;
  value: number;
}

const CURRENCIES = ['USD', 'EUR', 'CAD', 'CNY', 'CHF', 'SGD'];
const API_URL = 'https://currencyrateapi.com/api/latest';
const UPDATE_INTERVAL = 15 * 60 * 1000;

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
          CURRENCIES.map((currency) =>
            axios.get<CurrencyResponse>(API_URL, {
              params: { base: currency, quote: 'RUB' },
            }),
          ),
        );

        if (!isActive) return;

        setRates(
          responses.map((response, index) => ({
            code: CURRENCIES[index],
            value: Number(response.data.rates.rub),
          })),
        );
        setUpdatedAt(
          new Date().toLocaleTimeString('ru-RU', {
            hour: '2-digit',
            minute: '2-digit',
          }),
        );
        setError('');
      } catch {
        if (isActive) setError('Не удалось загрузить курсы валют. Попробуйте позже.');
      } finally {
        if (isActive) setIsLoading(false);
      }
    };

    void loadRates();
    const intervalId = window.setInterval(() => void loadRates(), UPDATE_INTERVAL);

    return () => {
      isActive = false;
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <section className="currency-section page-container" id="rates">
      <div className="currency-section__panel">
        <div className="currency-section__top">
          <h2>Exchange rate in internet bank</h2>
          <p>Update every 15 minutes{updatedAt ? `, ${updatedAt} MSK` : ''}</p>
        </div>

        <p className="currency-section__label">Currency</p>

        {isLoading && <p className="currency-section__state">Loading exchange rates...</p>}
        {!isLoading && error && (
          <p className="currency-section__state currency-section__state--error">{error}</p>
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
          className="currency-section__bank" src="/icons/temple.svg"/>
        <a className="currency-section__all" href="https://currencyrateapi.com/" target="_blank" rel="noreferrer">
          All courses
        </a>
      </div>
    </section>
  );
}