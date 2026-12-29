import { useState, type FormEvent } from 'react';
import axios from 'axios';
import { SITE_CONTENT } from '../utils/siteContent';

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
      setMessage(SITE_CONTENT.newsletter.success);
      setEmail('');
    } catch {
      setMessage(SITE_CONTENT.newsletter.error);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="newsletter page-container">
      <p className="newsletter__eyebrow">{SITE_CONTENT.newsletter.eyebrow}</p>

      <h2>{SITE_CONTENT.newsletter.title}</h2>

      <p className="newsletter__subtitle">{SITE_CONTENT.newsletter.subtitle}</p>

      <form className="newsletter__form" onSubmit={handleSubmit}>
        <label className="visually-hidden" htmlFor="newsletter-email">
          {SITE_CONTENT.newsletter.emailLabel}
        </label>

        <span className="newsletter__mail-icon" aria-hidden="true">
          ✉
        </span>

        <input
          id="newsletter-email"
          type="email"
          placeholder={SITE_CONTENT.newsletter.emailPlaceholder}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <button type="submit" disabled={isSending}>
          {isSending
            ? SITE_CONTENT.newsletter.sending
            : SITE_CONTENT.newsletter.submit}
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