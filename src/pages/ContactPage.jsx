import SectionPlaceholderPage from './SectionPlaceholderPage/SectionPlaceholderPage.jsx';

const CONTACT_CARDS = [
  {
    number: '01',
    title: 'Электронная почта',
    text: 'hello@pulse-studio.example — отвечаем в течение рабочего дня.',
  },
  {
    number: '02',
    title: 'Офис и встречи',
    text: 'Онлайн-консультации и проектные сессии в удобное для вас время.',
  },
  {
    number: '03',
    title: 'Быстрая запись',
    text: 'Нажмите «Записаться», чтобы оставить заявку прямо на сайте.',
  },
];

export default function ContactPage({ onBackToOverview, onBookClick }) {
  return (
    <SectionPlaceholderPage
      eyebrow="СВЯЗЬ С НАМИ"
      title="Давайте обсудим ваш проект"
      description="Свяжитесь с командой PULSE удобным способом или оставьте заявку на консультацию."
      cards={CONTACT_CARDS}
      onBackToOverview={onBackToOverview}
      onBookClick={onBookClick}
    />
  );
}
