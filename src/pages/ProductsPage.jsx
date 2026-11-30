import SectionPlaceholderPage from './SectionPlaceholderPage/SectionPlaceholderPage.jsx';

const PRODUCTS_CARDS = [
  {
    number: '01',
    title: 'PULSE Studio',
    text: 'Интерактивное пространство для прототипирования идей и совместной работы команд.',
  },
  {
    number: '02',
    title: 'PULSE Analytics',
    text: 'Наглядные метрики и отчёты для быстрого принятия продуктовых решений.',
  },
  {
    number: '03',
    title: 'PULSE Cloud',
    text: 'Надёжная облачная инфраструктура для запуска и масштабирования сервисов.',
  },
];

export default function ProductsPage({ onBackToOverview, onBookClick }) {
  return (
    <SectionPlaceholderPage
      eyebrow="ПРОДУКТЫ PULSE"
      title="Решения для роста ваших проектов"
      description="Выберите инструменты, которые ускоряют путь от первой идеи до стабильного результата."
      cards={PRODUCTS_CARDS}
      onBackToOverview={onBackToOverview}
      onBookClick={onBookClick}
    />
  );
}
