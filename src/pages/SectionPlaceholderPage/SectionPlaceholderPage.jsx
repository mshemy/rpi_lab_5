import './SectionPlaceholderPage.css';

export default function SectionPlaceholderPage({
  eyebrow,
  title,
  description,
  cards,
  onBackToOverview,
  onBookClick,
}) {
  return (
    <section className="section-page">
      <div className="section-page__hero">
        <p className="section-page__eyebrow">{eyebrow}</p>
        <h1 className="section-page__title">{title}</h1>
        <p className="section-page__description">{description}</p>
        <div className="section-page__actions">
          <button
            type="button"
            className="section-page__btn section-page__btn--primary"
            onClick={onBookClick}
          >
            Записаться
          </button>
          <button
            type="button"
            className="section-page__btn section-page__btn--secondary"
            onClick={onBackToOverview}
          >
            Назад к обзору
          </button>
        </div>
      </div>

      <div className="section-page__grid">
        {cards.map((card) => (
          <article key={card.number} className="section-page__card">
            <span className="section-page__card-num">{card.number}</span>
            <h2 className="section-page__card-title">{card.title}</h2>
            <p className="section-page__card-text">{card.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
