import { useState } from 'react';
import './BookingModal.css';

export default function BookingModal({ isOpen, onClose }) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setName('');
    setContact('');
    onClose();
  };

  return (
    <div
      className="booking-modal__backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={handleClose}
    >
      <div
        className="booking-modal__card"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="booking-modal__close"
          onClick={handleClose}
          aria-label="Закрыть окно"
        >
          ×
        </button>

        {submitted ? (
          <div className="booking-modal__success">
            <p className="booking-modal__eyebrow">ЗАЯВКА ОТПРАВЛЕНА</p>
            <h2 id="booking-modal-title" className="booking-modal__title">
              Спасибо, {name}!
            </h2>
            <p className="booking-modal__text">
              Мы свяжемся с вами по указанному контакту ({contact}) в ближайшее время.
            </p>
            <button
              type="button"
              className="booking-modal__submit"
              onClick={handleClose}
            >
              Вернуться на сайт
            </button>
          </div>
        ) : (
          <>
            <p className="booking-modal__eyebrow">ЗАПИСЬ НА КОНСУЛЬТАЦИЮ</p>
            <h2 id="booking-modal-title" className="booking-modal__title">
              Расскажите о вашей идее
            </h2>
            <p className="booking-modal__text">
              Оставьте контакты, и команда PULSE поможет подобрать оптимальное решение.
            </p>

            <form className="booking-modal__form" onSubmit={handleSubmit}>
              <label className="booking-modal__field">
                <span>Ваше имя</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Например, Анна"
                  required
                />
              </label>

              <label className="booking-modal__field">
                <span>Email или Telegram</span>
                <input
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="anna@example.com"
                  required
                />
              </label>

              <button type="submit" className="booking-modal__submit">
                Записаться
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
