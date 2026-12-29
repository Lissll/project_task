import { SITE_CONTENT } from '../utils/siteContent';

export default function FeaturesSection() {
  return (
    <section className="features page-container" id="features">
      <div className="features__visual">
        <img
          className="features__illustration"
          src="/person-illustration.png"
          alt={SITE_CONTENT.features.illustrationAlt}
        />
      </div>

      <div className="features__content">
        <h2>{SITE_CONTENT.features.title}</h2>

        <p className="features__description">
          {SITE_CONTENT.features.description}
        </p>

        <ul className="features__list">
          {SITE_CONTENT.features.benefits.map((benefit) => (
            <li key={benefit}>{benefit}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}