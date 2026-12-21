import { useState, type FormEvent } from 'react';
import axios from 'axios';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim() || isSending) return;

    setIsSending(true);
    setMessage('');

    try {
      await axios.post('/email', { email });
      setMessage('Вы успешно подписались на новости.');
      setEmail('');
    } catch {
      setMessage('Не удалось оформить подписку. Попробуйте позже.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="newsletter page-container">
      <p className="newsletter__eyebrow">Support</p>

      <h2>Subscribe Newsletter &amp; get</h2>

      <p className="newsletter__subtitle">Bank News</p>

      <form className="newsletter__form" onSubmit={handleSubmit}>
        <label className="visually-hidden" htmlFor="newsletter-email">
          Your email
        </label>

        <span className="newsletter__mail-icon" aria-hidden="true">
          ✉
        </span>

        <input
          id="newsletter-email"
          type="email"
          placeholder="Your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <button type="submit" disabled={isSending}>
          {isSending ? 'Sending...' : 'Subscribe'}
        </button>
      </form>

      {message && (
        <p className="newsletter__message" role="status">
          {message}
        </p>
      )}
    </section>
  );
}