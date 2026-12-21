const benefits = [
  'Powerful online protection.',
  'Cashback without borders.',
  'Personal design.',
  'Work anywhere in the world.',
];

export default function FeaturesSection() {
  return (
    <section className="features page-container" id="features">
      <div className="features__visual">
        <img
          className="features__illustration" src="/person-illustration.png" alt="Человек с ноутбуком" 
        />
      </div>
      <div className="features__content">
        <h2>We Provide Many Features You Can Use</h2>
        <p className="features__description">
          You can explore the features that we provide with fun and have their own functions each feature
        </p>
        <ul className="features__list">
          {benefits.map((benefit) => (
            <li key={benefit}>{benefit}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}