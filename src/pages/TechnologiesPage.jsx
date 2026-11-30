import SectionPlaceholderPage from './SectionPlaceholderPage/SectionPlaceholderPage.jsx';

const TECH_CARDS = [
  {
    number: '01',
    title: 'Модульная архитектура',
    text: 'Компонентный подход на базе React обеспечивает простоту поддержки и масштабирования.',
  },
  {
    number: '02',
    title: 'Высокая производительность',
    text: 'Мгновенная сборка на Vite и оптимизация ресурсов для быстрой загрузки страниц.',
  },
  {
    number: '03',
    title: 'Надёжность и безопасность',
    text: 'Современные стандарты разработки и предсказуемое управление состоянием.',
  },
];

export default function TechnologiesPage({ onBackToOverview, onBookClick }) {
  return (
    <SectionPlaceholderPage
      eyebrow="ТЕХНОЛОГИИ"
      title="Современный стек под капотом"
      description="Мы используем проверенные инструменты, чтобы интерфейсы оставались быстрыми, чистыми и удобными."
      cards={TECH_CARDS}
      onBackToOverview={onBackToOverview}
      onBookClick={onBookClick}
    />
  );
}
