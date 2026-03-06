# Текущее состояние проекта

## Текущий этап

- Стадия: **Корзина и сессии (гость → localStorage → синхронизация с БД).**
- Реализованы в user-service: Cart и Wishlist (Prisma-модели Cart, CartItem, Wishlist, WishlistItem), CartService/CartController (GET/POST/PATCH/DELETE /api/cart), WishlistService/WishlistController (GET/POST/DELETE /api/wishlist). Документация: CART_SESSION_FLOW.md (гость в localStorage, при логине синхронизация, после логина только API), API_DOCS.md (Cart API, Wishlist API), SEARCH_AND_FILTERS.md (подсекция про синхронизацию при логине).

## Следующие этапы

- **Заказы и оформление в order-service** — схема заказа, статусы, оформление из корзины.
- **Frontend (Nuxt SSR) и админка** — каталог, корзина, избранное, личный кабинет, админ-панель.

## Статус модулей

- [x] Планирование и архитектура
- [x] Backend: user‑service (auth + RBAC + cart + wishlist)
- [ ] Backend: catalog‑service (CRUD products/categories — готово, возможны доработки)
- [ ] Backend: order‑service
- [ ] Backend: payment‑stub
- [ ] Backend: notification‑service
- [ ] Frontend: Nuxt SSR (каталог, корзина, заказы)
- [ ] Админка: SPA (dashboard, catalog, orders, etc.)
- [ ] Документация и README для портфолио
- [ ] Docker‑композ и локальный запуск
- [ ] Аналитика и метрики
- [ ] Деплой‑документация для `jupiter-shop58.ru`

## Последние изменения (Cursor)

- Реализованы корзина и избранное в user-service: libs/dto (CartDTO, CartItemDTO, WishlistDTO, WishlistItemDTO). Prisma: Cart, CartItem, Wishlist, WishlistItem, миграция 20260306130000_add_cart_wishlist. CartModule (CartService, CartController): GET/POST/PATCH/DELETE /api/cart. WishlistModule (WishlistService, WishlistController): GET/POST/DELETE /api/wishlist. Документация: CART_SESSION_FLOW.md (гость — localStorage; при логине — синхронизация через POST /api/cart и POST /api/wishlist; после логина — только API). API_DOCS: Cart API, Wishlist API. SEARCH_AND_FILTERS: подсекция «Синхронизация корзины и избранного при логине». workflow_state и TODO обновлены.

## Формат работы Cursor

- Каждый шаг — одна атомарная задача.
- После шага обновляются:
  - `workflow_state.md`,
  - `TODO.md`,
  - соответствующие файлы в `docs/`.
