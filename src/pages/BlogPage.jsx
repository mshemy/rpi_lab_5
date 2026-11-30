import SectionPlaceholderPage from './SectionPlaceholderPage/SectionPlaceholderPage.jsx';

const BLOG_CARDS = [
  {
    number: '01',
    title: 'От концепции к релизу',
    text: 'Как структурировать работу над цифровым продуктом в три понятных этапа.',
  },
  {
    number: '02',
    title: 'Дизайн-системы в 2026',
    text: 'Почему минимализм, контраст и чёткая иерархия остаются ключевыми принципами UI.',
  },
  {
    number: '03',
    title: 'Замер метрик фронтенда',
    text: 'Какие показатели важно отслеживать перед публикацией веб-приложения.',
  },
];

export default function BlogPage({ onBackToOverview, onBookClick }) {
  return (
    <SectionPlaceholderPage
      eyebrow="БЛОГ PULSE"
      title="Статьи, кейсы и вдохновение"
      description="Делимся опытом разработки интерфейсов, разборами архитектуры и заметками команды."
      cards={BLOG_CARDS}
      onBackToOverview={onBackToOverview}
      onBookClick={onBookClick}
    />
  );
}
