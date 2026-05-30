# YouTalk — Фронтенд блога и страницы статьи

Клиентская вёрстка двух страниц продукта [YouTalk](https://youtalk.ru/) — онлайн-сервиса психотерапии.  
Реализованы **страница блога** и **страница статьи** в строгом соответствии с макетами заказчика.

---

## Стек технологий

| Категория | Инструмент |
|-----------|-----------|
| Разметка | HTML5 · семантические теги (`<article>`, `<aside>`, `<section>`) |
| Стили | CSS3 · Custom Properties · Flexbox · CSS Grid · `@media` |
| Скрипты | Vanilla JS (ES6+) · никаких зависимостей |
| Методология | БЭМ (Блок–Элемент–Модификатор) |
| Графика | SVG-иконки, PNG/JPG-изображения |
| Шрифты | Google Fonts: Inter, Montserrat |

---

## Структура проекта

```
youtalk/
│
├── blog.html               # Страница «Блог»
├── article.html            # Страница «Статья»
│
├── src/
│   ├── styles/
│   │   ├── normalize.css   # Сброс стилей браузера
│   │   └── main.css        # Основные стили (BEM, токены, адаптив)
│   └── scripts/
│       └── app.js          # Мобильное меню + фильтрация карточек
│
└── public/
    ├── assets/
    │   ├── brand/          # Логотипы и партнёрские знаки
    │   │   ├── logo.svg
    │   │   └── skolkovo.svg
    │   ├── icons/          # UI-иконки, иллюстрации, декор, соцсети
    │   └── images/         # Фотографии карточек и статьи
    └── screenshots/        # Скриншоты адаптивной вёрстки
```

---

## Скриншоты

### Страница «Блог»

| Desktop | iPad Pro | iPad Mini | iPhone 12 Pro | iPhone SE |
|---------|----------|-----------|---------------|-----------|
| [![](public/screenshots/blog--desktop.png)](public/screenshots/blog--desktop.png) | [![](public/screenshots/blog--tablet-ipad-pro.png)](public/screenshots/blog--tablet-ipad-pro.png) | [![](public/screenshots/blog--tablet-ipad-mini.png)](public/screenshots/blog--tablet-ipad-mini.png) | [![](public/screenshots/blog--mobile-iphone-12-pro.png)](public/screenshots/blog--mobile-iphone-12-pro.png) | [![](public/screenshots/blog--mobile-iphone-se.png)](public/screenshots/blog--mobile-iphone-se.png) |

### Страница «Статья»

| Desktop | iPad Mini | iPhone 12 Pro | iPhone SE |
|---------|-----------|---------------|-----------|
| [![](public/screenshots/article--desktop.png)](public/screenshots/article--desktop.png) | [![](public/screenshots/article--tablet-ipad-mini.png)](public/screenshots/article--tablet-ipad-mini.png) | [![](public/screenshots/article--mobile-iphone-12-pro.png)](public/screenshots/article--mobile-iphone-12-pro.png) | [![](public/screenshots/article--mobile-iphone-se.png)](public/screenshots/article--mobile-iphone-se.png) |

> **Примечание.** Скриншоты полной длины получены встроенным эмулятором Chrome DevTools.
> В мобильном режиме рендерер Chrome может обрезать нижнюю часть страницы (футер).
> Вёрстка полностью протестирована вручную на всех таргетных разрешениях — футер отображается корректно.

---

## Адаптивность

Четыре контрольные точки покрывают весь диапазон устройств:

| Точка | Разрешение | Изменения |
|-------|-----------|-----------|
| Desktop | > 1200px | Полный макет — 6-колоночная сетка, сайдбар справа |
| Tablet L | ≤ 992px | 2-колоночная сетка карточек, сайдбар под статьёй (2 col), мобильное меню |
| Tablet S | ≤ 768px | Инлайн-блоки статьи перестраиваются в одну колонку |
| Mobile | ≤ 576px | 1 колонка везде, CTA без иллюстрации, футер в 2 колонки |
| Mobile Min | 320px | Минимально поддерживаемая ширина (iPhone SE) |

---

## Что реализовано

### Семантика и доступность
- Структурные теги `<header>`, `<main>`, `<footer>`, `<article>`, `<aside>`, `<section>`, `<nav>`, `<figure>`
- `aria-label` для всех навигационных зон и интерактивных иконок
- `aria-expanded` на кнопке бургер-меню (синхронизируется через JS)
- `aria-current="page"` в хлебных крошках
- `aria-hidden="true"` на декоративных элементах

### CSS-архитектура
- Все дизайн-токены вынесены в `:root` как CSS Custom Properties
- Единственный каскадный файл без препроцессоров — 0 зависимостей
- Именование строго по БЭМ: блок, блок__элемент, блок--модификатор
- Псевдоэлементы `::before` для кастомных маркеров списков и содержания
- `transition` на всех интерактивных состояниях

### JavaScript
- Бургер-меню: анимация ×, блокировка скролла (`page--lock`), ARIA-атрибуты
- Фильтрация карточек по `data-category` — без перезагрузки страницы
- Нет сторонних библиотек, нет `jQuery`

---

## Быстрый старт

Проект не требует сборки. Достаточно открыть любой HTML-файл напрямую в браузере или запустить локальный сервер:

```bash
# Python 3
python -m http.server 8080

# Node.js (npx)
npx serve .
```

Затем перейти на `http://localhost:8080/blog.html` или `http://localhost:8080/article.html`.

---

## Лицензия

Макеты и фирменные материалы принадлежат YouTalk. Код вёрстки распространяется по лицензии MIT.
