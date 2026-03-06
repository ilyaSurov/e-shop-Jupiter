# Текущее состояние проекта

## Текущий этап

- Стадия: **Заказы и оформление в order-service.**
- Реализованы в order-service: Prisma-модели `Order` (userId, status, totalAmount, currency) и `OrderItem` (orderId, productId, quantity, price) с миграцией `20260306140000_add_order_and_order_item` (валюта + внешние ключи). OrderService/OrderController: `POST /api/orders` (создание заказа из списка товаров), `GET /api/orders` (список заказов пользователя), `GET /api/orders/:id`, `PATCH /api/orders/:id` (обновление статуса). DTO в `libs/dto/order.dto.ts`: OrderDTO, OrderItemDTO, CreateOrderDTO, CreateOrderItemDTO. Документация: SYSTEM_ARCHITECTURE.md (описание order-service), API_DOCS.md (Order API), ORDER_FLOW.md (подробный поток оформления заказа и статусы).

## Следующие этапы

- **Frontend (Nuxt SSR) и админка** — каталог, корзина, избранное, личный кабинет, админ-панель.

## Статус модулей

- [x] Планирование и архитектура
- [x] Backend: user‑service (auth + RBAC + cart + wishlist)
- [ ] Backend: catalog‑service (CRUD products/categories — готово, возможны доработки)
- [ ] Backend: order‑service (создание/просмотр/статусы заказов — в процессе интеграции с фронтом)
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
