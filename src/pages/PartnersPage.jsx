import SectionPlaceholderPage from './SectionPlaceholderPage/SectionPlaceholderPage.jsx';

const PARTNERS_CARDS = [
  {
    number: '01',
    title: 'Технологические альянсы',
    text: 'Интеграции с ведущими облачными и аналитическими платформами.',
  },
  {
    number: '02',
    title: 'Образовательные программы',
    text: 'Совместные инициативы с университетами и дизайн-сообществами.',
  },
  {
    number: '03',
    title: 'Партнёрская экосистема',
    text: 'Поддержка студий и команд, внедряющих решения PULSE для своих клиентов.',
  },
];

export default function PartnersPage({ onBackToOverview, onBookClick }) {
  return (
    <SectionPlaceholderPage
      eyebrow="ПАРТНЁРЫ"
      title="Создаём ценность вместе"
      description="Открыты к сотрудничеству с продуктовыми компаниями, дизайн-студиями и исследовательскими командами."
      cards={PARTNERS_CARDS}
      onBackToOverview={onBackToOverview}
      onBookClick={onBookClick}
    />
  );
}
