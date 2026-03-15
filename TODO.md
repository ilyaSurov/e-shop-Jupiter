# Список задач для реализации проекта "Юпитер"

Cursor сам дополняет/редактирует этот список.

## 1. Планирование и архитектура

- [x] Создать базовую структуру репозитория (monorepo).
- [x] Написать `PROJECT_PLAN.md` и `project_config.md`.
- [x] Создать `workflow_state.md` и `TODO.md`.
- [x] Создать `README.md` (черновик, потом дополнять).
- [x] Создать `docs/` и базовые файлы документации.

## 2. Backend: user‑service (аутентификация)

- [x] Создать базовые skeletons для микросервисов (`user-service`, `catalog-service`, `order-service`).
- [x] **feat(auth):** реализовать register / login / refresh / profile в `user-service`.
- [x] **feat(auth):** добавить role-based guards и permissions в user-service (JwtAuthGuard, RolesGuard, @Roles, UserController: /users/me, /users, PATCH /users/:id).
- [ ] Создать микросервис `user‑service` (Nest).
- [ ] Настроить PostgreSQL + Prisma.
- [ ] Реализовать JWT + refresh‑токены.
- [ ] Реализовать endpoints: регистрация, логин, refresh, logout, профиль.
- [ ] Написать `AUTH_FLOW.md`.

## 3. Backend: catalog‑service (каталог)

- [ ] Создать `catalog‑service`.
- [ ] **feat(catalog):** реализовать CRUD продуктов и категорий в catalog-service (NestJS + Prisma).
- [ ] Схема товаров: базовые поля + динамические характеристики (characteristics JSON).
- [ ] API: CRUD товаров, категорий, брендов.
- [ ] Фильтры по цене, категориям, брендам, характеристикам.
- [ ] Настройка Redis для кэширования товаров/категорий.
- [ ] Написать `SEARCH_AND_FILTERS.md`.

## 4. Backend: order‑service (заказы)

- [x] **feat(cart):** реализовать эндпоинты корзины и избранного в user-service (POST/GET/PATCH/DELETE /api/cart, POST/GET/DELETE /api/wishlist), контракт API для фронта.
- [x] **docs(cart):** описать поток корзины/избранного и синхронизацию с localStorage в CART_SESSION_FLOW.md.
- [ ] Создать `order‑service`.
- [ ] Схема заказа и статусов (`CREATED`, `PAYMENT_PENDING`, `PAID`, `IN_PROGRESS`, `SHIPPED`, `DELIVERED`, `CANCELLED`).
- [ ] Логика оформления заказа.
- [ ] Корзина и сессии (гость + авторизованный пользователь) — бэкенд-контракт готов; фронт и синхронизация в следующем блоке.
- [ ] Написать `CART_SESSION_FLOW.md` (базовое описание выполнено).
- [x] **feat(order):** реализовать создание заказов, список заказов пользователя и обновление статусов в order-service.
- [x] **docs(order):** добавить описание потока заказов в `docs/ORDER_FLOW.md`.

## 5. Backend: payment‑stub и интеграции

- [ ] Создать микросервис `payment‑stub`.
- [ ] Реализовать абстрактный интерфейс провайдера платежей.
- [ ] Подключить stub‑реализации Stripe/Яндекс.Кассы.
- [ ] Настроить интеграцию с `order‑service`.
- [ ] Написать `PAYMENT_GATEWAY_OVERVIEW.md`.

## 6. Backend: notification‑service и аналитика

- [ ] Создать `notification‑service`.
- [ ] Настроить RabbitMQ.
- [ ] События: заказ создан, оплата, модерация формы.
- [ ] Простой эндпоинт метрик для админки.
- [ ] Написать `SYSTEM_ARCHITECTURE.md`.

## 7. Frontend: Nuxt SSR (основной сайт)

- [x] Создать `frontend/` на Nuxt 3 (SSR).
- [x] Реализовать главную страницу (слайдер, блоки для клиентов, о нас, контакты, FAQ, виджет обратной связи).
- [x] Страница каталога + фильтры (price, brand, inStock).
- [x] Страница товара, корзины и оформления заказа (checkout).
- [ ] Страницы "О нас", "Клиенту", "Контакты", "Политика конфиденциальности", "Публичная оферта", "FAQ", "Обратная связь" (частично на главной).
- [x] Страница личного кабинета и авторизации (login, register, lost-password — заглушка).
- [x] **feat(frontend):** создать Nuxt SSR frontend с логином, каталогом, корзиной и оформлением заказа (в работе завершён для базового блока).

## 8. Админка (SPA)

- [ ] Создать `admin/` (Vue 3 SPA).
- [ ] Админ‑панель с разделами:
  - Dashboard (метрики),
  - Каталог (товары, категории, фильтры),
  - Заказы,
  - Пользователи,
  - Формы обратной связи,
  - Статические страницы,
  - Настройки платежей, SEO, SMTP.
- [ ] Стилизовать под палитру "Юпитер".

## 9. Docker и инфраструктура

- [ ] Создать `docker/docker-compose.yml`.
- [ ] Все микросервисы, PostgreSQL, Redis, RabbitMQ, Nginx.
- [ ] Локальный запуск `docker-compose up`.
- [ ] Написать `DEPLOYMENT_GUIDE.md` (локально + кратко для прод).

## 10. Безопасность и документация

- [ ] Написать `SECURITY.md`.
- [ ] Обновить `README.md` как портфолио‑диплом.
- [ ] Проверить, что все документы из `docs/` актуальны.
