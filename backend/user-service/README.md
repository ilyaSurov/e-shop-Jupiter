# user-service

Сервис аутентификации и пользователей (NestJS + Prisma + PostgreSQL).

## Зависимости

- **NestJS** 10
- **Prisma** 5 (ORM, PostgreSQL)
- **bcrypt** — хеширование паролей
- **class-validator** / **class-transformer** — валидация DTO
- **@nestjs/jwt**, **@nestjs/passport**, **passport-jwt** — JWT-аутентификация
- **dotenv-cli** — загрузка `.env` при запуске миграций (удобно на Windows)

## Перед первым запуском

1. **Запустите PostgreSQL** (из корня репозитория):
   ```powershell
   cd docker
   docker-compose up -d postgres
   ```

2. **Создайте `.env`** в каталоге `backend/user-service` (если ещё нет):
   ```powershell
   copy .env.example .env
   ```
   Для локального запуска в `.env` должен быть `DATABASE_URL=postgresql://jupiter:jupiter@localhost:5432/jupiter?schema=public`.

3. **Установка и миграции** (из `backend/user-service`):
   ```powershell
   npm install
   npm run prisma:migrate
   ```
   Скрипт `prisma:migrate` использует `dotenv-cli` для загрузки переменных из `.env` (`dotenv -e .env -- prisma migrate dev`), чтобы миграции работали стабильно на Windows.

4. **Запуск**:
   ```powershell
   npm run start:dev
   ```

## Эндпоинты

| Метод | Путь | Описание |
|-------|------|----------|
| POST | `/api/auth/register` | Регистрация (email, password). Ответ: UserDTO. |
| POST | `/api/auth/login` | Вход. Ответ: access + refresh токены (TokensDTO). |
| POST | `/api/auth/refresh` | Обновление пары токенов по refresh. |
| GET | `/api/auth/profile` | Профиль текущего пользователя (JWT обязателен). |
| GET | `/api/users/me` | Текущий пользователь (JWT). |
| GET | `/api/users` | Список пользователей (только admin). |
| PATCH | `/api/users/:id` | Обновление пользователя, в т.ч. роль (только admin). |
| GET | `/api/cart` | Корзина текущего пользователя (JWT). |
| POST | `/api/cart` | Добавить позицию в корзину (productId, quantity, price). |
| PATCH | `/api/cart/:itemId` | Изменить количество в корзине. |
| DELETE | `/api/cart/:itemId` | Удалить позицию из корзины. |
| GET | `/api/wishlist` | Избранное текущего пользователя (JWT). |
| POST | `/api/wishlist` | Добавить товар в избранное (productId). |
| DELETE | `/api/wishlist/:itemId` | Удалить позицию из избранного. |

Детальные контракты запросов/ответов и коды ошибок — в `docs/API_DOCS.md` и `docs/AUTH_FLOW.md`. Поток корзины и синхронизация с localStorage — в `docs/CART_SESSION_FLOW.md`.
