import './FeatureCards.css';

const FEATURES = [
  { number: '01', title: 'Идея' },
  { number: '02', title: 'Подход' },
  { number: '03', title: 'Результат' },
];

export default function FeatureCards({ items = FEATURES }) {
  return (
    <section className="feature-cards" aria-label="Ключевые этапы">
      {items.map((item) => (
        <article key={item.number} className="feature-card">
          <span className="feature-card__number">{item.number}</span>
          <h2 className="feature-card__title">{item.title}</h2>
        </article>
      ))}
    </section>
  );
}
