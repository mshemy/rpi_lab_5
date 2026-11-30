import './Header.css';

const DEFAULT_NAV_ITEMS = [
  { id: 'overview', label: 'Обзор' },
  { id: 'products', label: 'Продукты' },
  { id: 'technologies', label: 'Технологии' },
  { id: 'partners', label: 'Партнёры' },
  { id: 'blog', label: 'Блог' },
  { id: 'contact', label: 'Связь' },
];

export default function Header({
  navItems = DEFAULT_NAV_ITEMS,
  activeSection = 'overview',
  onNavigate = () => {},
  onBookClick = () => {},
}) {
  return (
    <header className="site-header">
      <button
        type="button"
        className="site-header__logo"
        onClick={() => onNavigate('overview')}
        aria-label="PULSE — перейти на главную"
      >
        PULSE
      </button>

      <nav className="site-header__nav" aria-label="Основная навигация">
        {navItems.map((item) => {
          const isActive = item.id === activeSection;
          return (
            <button
              key={item.id}
              type="button"
              className={`site-header__link ${isActive ? 'site-header__link--active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      <button
        type="button"
        className="site-header__cta"
        onClick={onBookClick}
      >
        Записаться
      </button>
    </header>
  );
}
