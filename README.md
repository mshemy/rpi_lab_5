# PULSE

## Архитектура проекта

```text
src/
├── components/              # Переиспользуемые UI-компоненты
│   ├── FeatureCards/        # Нижний ряд карточек (01 Идея, 02 Подход, 03 Результат)
│   ├── GeometricArt/        # SVG-композиция из трёх пересекающихся кругов
│   ├── Header/              # Шапка с логотипом, навигацией и кнопкой «Записаться»
│   └── HeroSection/         # Главный экран раздела «Обзор»
├── hooks/                   # Кастомные React-хуки
│   └── useNavigation.js     # Навигация между разделами + синхронизация с #hash
├── pages/                   # Страницы разделов навигации
│   ├── OverviewPage/        # Главная страница «Обзор»
│   ├── SectionPlaceholderPage/ # Единый шаблон для разделов-заглушек
│   ├── ProductsPage.jsx     # Раздел «Продукты»
│   ├── TechnologiesPage.jsx # Раздел «Технологии»
│   ├── PartnersPage.jsx     # Раздел «Партнёры»
│   ├── BlogPage.jsx         # Раздел «Блог»
│   └── ContactPage.jsx      # Раздел «Связь»
├── styles/
│   └── global.css           # CSS-переменные и базовые стили
├── utils/                   # Вспомогательные функции и конфигурация
│   ├── metrics.js           # Утилиты для работы с Performance API
│   └── navigation.js        # Список разделов, валидация и заголовки страниц
├── App.jsx                  # Корневой компонент и переключение разделов
├── App.css                  # Стили основной оболочки приложения
└── main.jsx                 # Точка входа React
```

---

## Инструкция по запуску

### Требования

- **Node.js** `18+`
- **npm** `9+`

### 1. Установка зависимостей

```bash
npm install
```

### 2. Запуск в режиме разработки

```bash
npm run dev
```

После запуска откройте в браузере `http://localhost:5173/`.

### 3. Production-сборка и предпросмотр

```bash
npm run build
npm run preview
```

---

## Измеренные метрики

### Lighthouse (Google Chrome, режим Инкогнито)

| Категория | Оценка |
| --- | --- |
| Performance | `88 / 100` |
| Accessibility | `94 / 100` |
| Best Practices | `100 / 100` |
| SEO | `91 / 100` |

### Детальные показатели производительности

| Метрика | Значение |
| --- | --- |
| First Contentful Paint (FCP) | `1.2 s` |
| Largest Contentful Paint (LCP) | `1.9 s` |
| Total Blocking Time (TBT) | `0 ms` |
| Cumulative Layout Shift (CLS) | `0.004` |
| Speed Index | `1.2 s` |
