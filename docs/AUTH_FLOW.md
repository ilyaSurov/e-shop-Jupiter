## Поток аутентификации и управления сессиями

Этот документ описывает базовый сценарий аутентификации в интернет‑магазине "Юпитер": от регистрации до выхода из системы, с использованием JWT access/refresh токенов.

### 1. Регистрация пользователя (Register)

1. Гость заполняет форму регистрации (email, пароль).
2. Фронтенд отправляет запрос в `user-service`:

   - **`POST /api/auth/register`**
   - Тело запроса (пример):

   ```json
   {
     "email": "user@example.com",
     "password": "StrongPassword123"
   }
   ```

   Опционально: `"role": "user"` (по умолчанию `user`; значение `admin` допустимо только при наличии отдельной логики выдачи ролей).

3. `user-service`:
   - валидирует email и пароль (пароль не менее 6 символов),
   - хеширует пароль (bcrypt),
   - создаёт пользователя в PostgreSQL (Prisma),
   - по умолчанию назначает роль `user`.
4. Ответ **201 Created** — краткая информация о пользователе (без пароля):

   ```json
   {
     "id": "clxx1234567890abcdef",
     "email": "user@example.com",
     "role": "user",
     "createdAt": "2025-02-28T12:00:00.000Z"
   }
   ```

   При дубликате email — **409 Conflict**.
   При ошибках валидации — **400** / **422**.

### 2. Логин (Login) и выдача JWT

1. Пользователь вводит email и пароль на форме входа.
2. Фронтенд отправляет запрос:

   - **`POST /api/auth/login`**
   - Тело запроса:

   ```json
   {
     "email": "user@example.com",
     "password": "StrongPassword123"
   }
   ```

3. `user-service`:
   - ищет пользователя по `email`,
   - сравнивает пароль с хешем (bcrypt),
   - при успехе формирует пару:
     - **access‑token** (срок из `JWT_EXPIRES_IN`, например 15m),
     - **refresh‑token** (срок из `JWT_REFRESH_EXPIRES_IN`, например 7d).
   - В payload access‑токена (и refresh): `sub` (user id), `email`, `role`.

4. Ответ **200 OK** — объект с токенами:

   ```json
   {
     "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
     "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   }
   ```

   При неверном email/пароле — **401 Unauthorized**.

5. Токены:
   - **access** — передаётся в заголовке `Authorization: Bearer <access>`,
   - **refresh** — хранится на клиенте (httpOnly cookie или защищённое хранилище) и используется только для `POST /api/auth/refresh`.

### 3. Обновление токена (Refresh)

1. При истечении access‑токена фронтенд перехватывает 401 и вызывает:

   - **`POST /api/auth/refresh`**
   - Тело запроса:

   ```json
   {
     "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   }
   ```

2. `user-service`:
   - проверяет подпись и срок действия refresh‑токена (TTL; blacklist — на следующих этапах),
   - при успехе генерирует новую пару access + refresh и возвращает её.

3. Ответ **200 OK**:

   ```json
   {
     "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
     "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   }
   ```

   При отсутствии/невалидном/истёкшем refresh‑токене — **401 Unauthorized**.

4. Фронтенд сохраняет новую пару и при необходимости повторяет исходный запрос.

### 4. Профиль (Profile)

Запрос с access‑токеном:

- **`GET /api/auth/profile`**
- Заголовок: `Authorization: Bearer <access_token>`

Ответ **200 OK** — данные пользователя без пароля:

```json
{
  "id": "clxx1234567890abcdef",
  "email": "user@example.com",
  "role": "user",
  "createdAt": "2025-02-28T12:00:00.000Z"
}
```

Без токена или с невалидным/истёкшим токеном — **401 Unauthorized**.

### 5. Logout и отзыв токенов

1. Пользователь нажимает "Выход".
2. Фронтенд вызывает:

   - `POST /api/auth/logout` (к реализации на следующем этапе)
   - Передаёт refresh‑токен (в теле или cookie).

3. `user-service`:
   - добавляет refresh‑токен в blacklist (например, в Redis с TTL),
   - при необходимости инвалидирует связанные сессии/устройства,
   - возвращает `200`/`204`.

4. Фронтенд:
   - удаляет access‑токен и refresh‑токен из localStorage/cookie,
   - очищает локальные данные пользователя (профиль, заказы, и т.п.).

### 6. Роли и защита маршрутов

- В JWT хранится claim `role` со значением `"user"` или `"admin"`.
- Backend использует **RolesGuard** и декоратор **@Roles('admin')**: маршруты с этой комбинацией доступны только при `role === 'admin'`.
- Nuxt‑фронтенд и админка используют роль из JWT для защиты маршрутов и условного отображения UI.

### 7. RBAC — эндпоинты /api/users

Схема доступа:

| Метод | Путь | Кто может | Описание |
|-------|------|-----------|----------|
| GET | `/api/users/me` | любой аутентифицированный (user или admin) | Текущий профиль (аналог GET /api/auth/profile). |
| GET | `/api/users` | только **admin** | Список всех пользователей (id, email, role, createdAt). |
| PATCH | `/api/users/:id` | только **admin** | Обновить роль пользователя. |

Примеры с ролями:

- **Запрос текущего профиля (user или admin):**
  - `GET /api/users/me`
  - Заголовок: `Authorization: Bearer <access_token>`
  - Ответ **200**: `{ "id", "email", "role", "createdAt" }`. Без токена — **401**.

- **Список пользователей (только admin):**
  - `GET /api/users`
  - Заголовок: `Authorization: Bearer <access_token>` (роль в токене = admin).
  - Ответ **200**: массив `UserDTO`. При role !== admin — **403 Forbidden**.

- **Обновление роли (только admin):**
  - `PATCH /api/users/:id`
  - Тело: `{ "role": "admin" }` или `{ "role": "user" }`.
  - Ответ **200**: обновлённый `UserDTO`. При отсутствии пользователя — **404**. При role !== admin — **403**.

Реализация: `user-service` — JwtAuthGuard, RolesGuard, декоратор @Roles, UserController (me, list, PATCH). JwtStrategy передаёт в `request.user` payload с полем `role`.
