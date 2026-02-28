# Текущее состояние проекта

## Текущий этап

- Стадия: **Первый атомарный блок микросервисов (skeletons + общая схема БД)**  
- Последний модуль: базовые skeletons для `user-service`, `catalog-service`, `order-service`; общая Prisma-схема в `migrations/` и в каждом сервисе; общие DTO в `libs/dto/`.  
- Следующий шаг: **реализация аутентификации в `user-service`**: register / login / refresh / profile.

## Статус модулей

- [ ] Планирование и архитектура
- [ ] Backend: user‑service
- [ ] Backend: catalog‑service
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

- Завершён первый атомарный блок: skeletons для `user-service`, `catalog-service`, `order-service` (AppModule, PrismaModule, AuthModule/CatalogModule/OrderModule, контроллеры и сервисы-заглушки).
- Добавлена общая схема Prisma в `migrations/schema.prisma` и в `backend/*/prisma/schema.prisma` (User, Product, Category, Brand, Order, OrderItem).
- Созданы общие DTO в `libs/dto/` (UserDTO, UserCreateDTO, UserLoginDTO, TokensDTO, ProductDTO, CategoryDTO, BrandDTO, OrderDTO, OrderItemDTO).
- Обновлены `docs/SYSTEM_ARCHITECTURE.md`, `docs/API_DOCS.md`, `workflow_state.md`, `TODO.md`.

## Формат работы Cursor

- Каждый шаг — одна атомарная задача.
- После шага обновляются:
  - `workflow_state.md`,
  - `TODO.md`,
  - соответствующие файлы в `docs/`.
