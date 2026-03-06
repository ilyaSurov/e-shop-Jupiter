## Системная архитектура интернет‑магазина "Юпитер"

Этот документ описывает высокоуровневую архитектуру проекта "Юпитер" — интернет‑магазина строительных материалов.

### 1. Общий обзор

- Monorepo‑подход: единый репозиторий для backend‑микросервисов, основного Nuxt‑фронтенда, админки и инфраструктуры.
- Backend: набор NestJS‑микросервисов с использованием Prisma и PostgreSQL.
- Инфраструктура: Docker + docker‑compose, Redis для кэша и сессий, RabbitMQ для асинхронных событий, Nginx‑proxy (будет добавлен на следующих этапах).

### 2. Структура монорепозитория

- `backend/` — backend‑микросервисы:
  - `user-service` — пользователи, аутентификация, роли.
  - `catalog-service` — каталог товаров, категории, бренды, динамические характеристики, фильтры.
  - `order-service` — корзина, заказы, статусы.
  - `payment-stub` — заглушка платёжных провайдеров.
  - `notification-service` — события и аналитика (RabbitMQ).
- `frontend/` — Nuxt 3 (SSR) основной сайт.
- `admin/` — SPA‑админка на Vue 3.
- `docker/` — инфраструктурные конфиги, включая `docker-compose.yml`.
- `migrations/` — Prisma‑миграции для PostgreSQL.
- `libs/` — общие DTO/модели/утилиты, используемые несколькими сервисами.
- `scripts/` — вспомогательные dev‑скрипты и утилиты.
- `docs/` — техническая документация проекта.

### 3. Инфраструктура и окружение

- **PostgreSQL** — основная база данных, поднимается через Docker.
- **Redis** — кэш товаров/категорий/фильтров и хранилище сессий (гостей и авторизованных пользователей).
- **RabbitMQ** — брокер сообщений для событий: создание заказа, оплата, модерация форм и др.
- **Docker Compose** — локальное окружение разработчика, описано в `docker/docker-compose.yml`.

### 4. Микросервисы (текущее состояние)

- **user-service** (порт 3001): аутентификация и пользователи. Модули: `AppModule`, `PrismaModule`, `AuthModule`, `CartModule`, `WishlistModule`, `UsersModule`. Эндпоинты: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/refresh`, `GET /api/auth/profile`, `GET /api/users/me`, `GET /api/users`, `PATCH /api/users/:id`, а также `GET/POST/PATCH/DELETE /api/cart` и `GET/POST/DELETE /api/wishlist` для корзины и избранного.
- **catalog-service** (порт 3002): каталог товаров, категории, бренды. Модули: `AppModule`, `PrismaModule`, `CatalogModule` (`ProductService`, `ProductController`, `CategoryService`, `CategoryController`). API: CRUD продуктов (GET/POST/PATCH/DELETE `/api/products`, фильтры по price, category, brand, inStock), CRUD категорий (GET/POST/PATCH/DELETE `/api/categories`). Зависимость от user-service: через JWT/RBAC для защищённых операций (админка) — при необходимости проверка токена и роли admin.
- **order-service** (порт 3003): заказы и позиции заказа. Модули: `AppModule`, `PrismaModule`, `OrderModule` (`OrderService`, `OrderController`). Prisma: модели `Order` (userId, status, totalAmount, currency) и `OrderItem` (orderId, productId, quantity, price) со связями к `User` и `Product`. API: `POST /api/orders` (создание заказа из списка товаров/корзины), `GET /api/orders` (список заказов пользователя), `GET /api/orders/:id`, `PATCH /api/orders/:id` (обновление статуса, для админки).

Общая схема БД (User, Product, Category, Brand, Order, OrderItem) описана в `migrations/schema.prisma` и продублирована в `backend/*/prisma/schema.prisma` для консистентности. Общие DTO — в `libs/dto/`.

По мере реализации сервисов и API этот документ будет дополняться деталями взаимодействий (диаграммы, схемы потоков данных и событий).
