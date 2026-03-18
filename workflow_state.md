# Текущее состояние проекта

## Текущий этап

- Стадия: **Административная панель (admin‑SPA)** — реализована полностью.
- Реализован Nuxt 3 SSR фронтенд в `frontend/`: страницы главная, каталог, товар, корзина, checkout, auth (login, register, lost-password), личный кабинет, каркас админки. Composables: useAuth (JWT, localStorage, login/register/refresh), useCart (localStorage, sync с /api/cart), useCatalog (/api/products), useOrders (/api/orders). Layout с хедером, футером, виджетом обратной связи. Стили Tailwind, палитра «Юпитер». Документация: FRONTEND_FLOW.md, раздел в README, обновлён API_DOCS (Order API ↔ Nuxt).

## Следующие этапы

- **Деплой и SEO / аналитика** — Docker Compose, Nginx, SEO-оптимизация, Google Analytics.

## Статус модулей

- [x] Планирование и архитектура
- [x] Backend: user‑service (auth + RBAC + cart + wishlist)
- [ ] Backend: catalog‑service (CRUD products/categories — готово, возможны доработки)
- [ ] Backend: order‑service (создание/просмотр/статусы заказов — в процессе интеграции с фронтом)
- [ ] Backend: payment‑stub
- [ ] Backend: notification‑service
- [x] Frontend: Nuxt SSR (каталог, корзина, заказы, auth, checkout)
- [ ] Админка: SPA (dashboard, catalog, orders, etc.)
- [ ] Документация и README для портфолио
- [ ] Docker‑композ и локальный запуск
- [ ] Аналитика и метрики
- [ ] Деплой‑документация для `jupiter-shop58.ru`

## Последние изменения (Cursor)

- Создан Nuxt 3 SSR фронтенд в `frontend/`: package.json, nuxt.config (runtimeConfig API URLs), Tailwind с палитрой Юпитер. Composables useAuth, useCart, useCatalog, useOrders. Layout default, компоненты AppHeader, AppFooter, AppSlider, ProductCard, FeedbackForm. Страницы: index, catalog, product/[id], cart, checkout, auth/login, auth/register, auth/lost-password, user/profile, admin/index. Middleware auth для /user/profile. Документация: FRONTEND_FLOW.md, раздел Frontend в README, в API_DOCS — связка Order API с Nuxt composables. workflow_state и TODO обновлены.

- Реализованы корзина и избранное в user-service: libs/dto (CartDTO, CartItemDTO, WishlistDTO, WishlistItemDTO). Prisma: Cart, CartItem, Wishlist, WishlistItem, миграция 20260306130000_add_cart_wishlist. CartModule (CartService, CartController): GET/POST/PATCH/DELETE /api/cart. WishlistModule (WishlistService, WishlistController): GET/POST/DELETE /api/wishlist. Документация: CART_SESSION_FLOW.md (гость — localStorage; при логине — синхронизация через POST /api/cart и POST /api/wishlist; после логина — только API). API_DOCS: Cart API, Wishlist API. SEARCH_AND_FILTERS: подсекция «Синхронизация корзины и избранного при логине». workflow_state и TODO обновлены.

## Формат работы Cursor

- Каждый шаг — одна атомарная задача.
- После шага обновляются:
  - `workflow_state.md`,
  - `TODO.md`,
  - соответствующие файлы в `docs/`.
