# Текущее состояние проекта

## Текущий этап

- Стадия: **Аутентификация в user-service реализована**  
- Последний модуль: `AuthService` (register, login, refresh, getProfile), `AuthController`, JWT (access + refresh), `JwtAuthGuard`, валидация DTO (class-validator), bcrypt. Документация: `AUTH_FLOW.md`, `API_DOCS.md` обновлены.  
- Следующий шаг: **реализация защиты маршрутов (role === user/admin)** — role-based guards и permissions в user-service.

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

- Реализована аутентификация в `user-service`: register (201, UserDTO), login (TokensDTO), refresh (новая пара токенов), profile (GET с JwtAuthGuard). Используются bcrypt, JwtService (access/refresh), Passport JWT strategy, class-validator для DTO.
- Обновлены `docs/AUTH_FLOW.md` (реальные примеры JSON для register/login/refresh/profile), `docs/API_DOCS.md` (auth endpoints и коды 200/201/400/401/409).

## Формат работы Cursor

- Каждый шаг — одна атомарная задача.
- После шага обновляются:
  - `workflow_state.md`,
  - `TODO.md`,
  - соответствующие файлы в `docs/`.
