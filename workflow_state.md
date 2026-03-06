# Текущее состояние проекта

## Текущий этап

- Стадия: **Реализация аутентификации в user-service завершена.**  
- Донастроены: README user-service (зависимости, инструкции, список эндпоинтов), детальные контракты в `docs/API_DOCS.md` (register, login, refresh, profile, users/me, users, PATCH users/:id), коды 200, 201, 401, 403, 409 и примеры JSON.
- Следующий этап: **Начало реализации catalog-service: CRUD продуктов и категорий.**

## В работе

- **catalog-service:** CRUD продуктов и категорий (Product: id, name, price, inStock, description, mainImage, categoryId, sku, brand, characteristics; Category: id, name, slug, parentId, description). Эндпоинты: GET/POST/PATCH/DELETE products, GET/POST/PATCH/DELETE categories, фильтры по price, category, brand, inStock.

## Следующий этап (после catalog-service)

- Реализация корзины и сессий (гость → localStorage → синхронизация с БД).

## Статус модулей

- [x] Планирование и архитектура
- [x] Backend: user‑service (auth + RBAC)
- [ ] Backend: catalog‑service (CRUD products/categories — в работе)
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

- Донастройка user-service: README (зависимости, npm install, prisma:migrate, start:dev, таблица эндпоинтов). API_DOCS: детальные контракты Auth/Users (UserCreateDTO, UserLoginDTO, TokensDTO, UserDTO), HTTP-коды, примеры JSON; раздел Catalog API (paths products/categories). workflow_state и TODO обновлены. Начата реализация catalog-service: CRUD продуктов и категорий, фильтры, DTO в libs/dto, секция в SEARCH_AND_FILTERS, описание в SYSTEM_ARCHITECTURE.

## Формат работы Cursor

- Каждый шаг — одна атомарная задача.
- После шага обновляются:
  - `workflow_state.md`,
  - `TODO.md`,
  - соответствующие файлы в `docs/`.
