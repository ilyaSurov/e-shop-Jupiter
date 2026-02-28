# Текущее состояние проекта

## Текущий этап

- Стадия: **RBAC в user-service реализован**  
- Последний модуль: `RolesGuard`, декоратор `@Roles`, `UserController` (GET /api/users/me, GET /api/users, PATCH /api/users/:id), защита эндпоинтов через JwtAuthGuard + RolesGuard. Документация: RBAC-схемы и примеры в `AUTH_FLOW.md`, `API_DOCS.md`.  
- Следующий шаг: по плану из TODO.md (например, catalog-service или следующие задачи backend).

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

- Реализован RBAC в `user-service`: RolesGuard, декоратор @Roles('user' | 'admin'), UserController — GET /api/users/me (любой авторизованный), GET /api/users и PATCH /api/users/:id (только admin). JwtStrategy передаёт role в request.user.
- Обновлены `docs/AUTH_FLOW.md` (раздел RBAC, таблица доступа, примеры с ролями), `docs/API_DOCS.md` (paths и коды для /api/users).

## Формат работы Cursor

- Каждый шаг — одна атомарная задача.
- После шага обновляются:
  - `workflow_state.md`,
  - `TODO.md`,
  - соответствующие файлы в `docs/`.
