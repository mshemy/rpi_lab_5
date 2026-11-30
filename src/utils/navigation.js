export const NAV_ITEMS = [
  { id: 'overview', label: 'Обзор' },
  { id: 'products', label: 'Продукты' },
  { id: 'technologies', label: 'Технологии' },
  { id: 'partners', label: 'Партнёры' },
  { id: 'blog', label: 'Блог' },
  { id: 'contact', label: 'Связь' },
];

export const DEFAULT_SECTION = 'overview';

export function isValidSection(sectionId) {
  return NAV_ITEMS.some((item) => item.id === sectionId);
}

export function getInitialSection() {
  if (typeof window === 'undefined') {
    return DEFAULT_SECTION;
  }

  const hash = window.location.hash.replace('#', '').trim();
  return isValidSection(hash) ? hash : DEFAULT_SECTION;
}

export function getSectionTitle(sectionId) {
  const current = NAV_ITEMS.find((item) => item.id === sectionId);
  return current
    ? `PULSE — ${current.label}`
    : 'PULSE — Место, где идеи становятся реальностью';
}
