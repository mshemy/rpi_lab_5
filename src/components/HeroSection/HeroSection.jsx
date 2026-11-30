import GeometricArt from '../GeometricArt/GeometricArt.jsx';
import './HeroSection.css';

export default function HeroSection({ onExploreClick = () => {} }) {
  return (
    <section className="hero-section">
      <div className="hero-section__content">
        <p className="hero-section__eyebrow">ОТКРОЙТЕ БОЛЬШЕ</p>
        <h1 className="hero-section__title">
          Место, где идеи
          <br />
          становятся реальностью
        </h1>
        <p className="hero-section__description">
          Исследуйте возможности, находите вдохновение и
          выбирайте то, что подходит именно вам.
        </p>
        <button
          type="button"
          className="hero-section__cta"
          onClick={onExploreClick}
        >
          Изучить
        </button>
      </div>

      <div className="hero-section__visual">
        <GeometricArt />
      </div>
    </section>
  );
}
