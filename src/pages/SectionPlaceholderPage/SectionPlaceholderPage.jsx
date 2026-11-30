import './SectionPlaceholderPage.css';

export default function SectionPlaceholderPage({
  eyebrow,
  title,
  description,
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
          >
            Записаться
          </button>
          <button
            type="button"
            className="section-page__btn section-page__btn--secondary"
          >
            Назад к обзору
          </button>
        </div>
      </div>
    </section>
  );
}
