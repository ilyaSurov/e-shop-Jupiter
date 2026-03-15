## API интернет‑магазина "Юпитер" — общие принципы

Этот документ описывает общие конвенции REST‑API проекта "Юпитер".

### 1. Стиль API и базовый URL

- Архитектурный стиль: **REST‑подобный** JSON API.
- Транспорт: HTTP/HTTPS.
- Формат данных: `application/json; charset=utf-8`.
- Базовые префиксы (конкретные хосты зависят от окружения):
  - Основной публичный API: `/api`.
  - Микросервисы (логически):
    - `user-service`: `/api/users/...`
    - `catalog-service`: `/api/catalog/...`
    - `order-service`: `/api/orders/...`
    - `payment-stub`: `/api/payments/...`
    - `notification-service`: `/api/notifications/...`

### 2. Формат запросов и ответов

- Все тела запросов и ответов — JSON.
- В случае успеха:
  - Для ресурсов: возвращается объект или массив объектов.
  - Для операций без ресурса (например, logout) — объект с полем `success`.
- В случае ошибок:
  - Код статуса HTTP соответствует типу ошибки (4xx/5xx).
  - Ответ содержит JSON‑объект со стандартной структурой:

```json
{
  "error": {
    "code": "STRING_CODE",
    "message": "Человекочитаемое описание ошибки",
    "details": { }
  }
}
```

### 3. Общие поля и метаданные

- **Пагинация** для списков:
  - Запрос: параметры `page`, `limit` (или `offset`, `limit` в зависимости от сервиса).
  - Ответ:
    - `items`: массив сущностей,
    - `total`: общее количество элементов,
    - `page` / `limit` или `offset` / `limit`.
- **Сортировка и фильтрация**:
  - Стандартные параметры: `sort`, `order`, а также специфичные фильтры (`priceFrom`, `priceTo`, `category`, `brand`, характеристики и т.п.).

### 4. Аутентификация и авторизация

- Аутентификация выполняется через **JWT**:
  - Access‑токен (короткоживущий).
  - Refresh‑токен (долгоживущий, с возможностью отзыва/blacklist).
- Формат передачи access‑токена:
  - Рекомендуемо: заголовок `Authorization: Bearer <access_token>`.
  - Для SSR/браузера дополнительно возможна cookie‑передача (описано в `AUTH_FLOW.md`).
- В JWT присутствует claim `role` (`"user"` или `"admin"`), на основании которого backend применяет авторизационные правила.

### 5. Общие коды ответов

- `200 OK` — успешный запрос, данные в теле ответа.
- `201 Created` — ресурс создан, ссылка/идентификатор могут быть в заголовке `Location` или теле ответа.
- `204 No Content` — успешный запрос без тела.
- `400 Bad Request` — некорректные данные запроса.
- `401 Unauthorized` — требуется аутентификация или истёк/некорректен JWT.
- `403 Forbidden` — недостаточно прав (например, попытка доступа к admin‑ресурсам).
- `404 Not Found` — ресурс не найден.
- `409 Conflict` — конфликт состояния (например, дубль email при регистрации).
- `422 Unprocessable Entity` — валидационные ошибки.
- `500 Internal Server Error` — внутренняя ошибка сервера.

### 6. Версионирование API

- На первом этапе допускается одна версия без префикса.
- При необходимости может использоваться префикс вида `/api/v1/...`.

### 7. Базовые paths (загрузка)

Ниже перечислены ключевые эндпоинты. Детальные контракты — в `AUTH_FLOW.md` и в описании ниже.

| Метод | Путь | Сервис | Описание |
|-------|------|--------|----------|
| POST | `/api/auth/register` | user-service | Регистрация (email, password). |
| POST | `/api/auth/login` | user-service | Вход, ответ: access + refresh. |
| POST | `/api/auth/refresh` | user-service | Новая пара токенов по refresh. |
| GET | `/api/auth/profile` | user-service | Профиль (JWT обязателен). |
| GET | `/api/users/me` | user-service | Текущий профиль (JWT). |
| GET | `/api/users` | user-service | Список пользователей (только admin). |
| PATCH | `/api/users/:id` | user-service | Обновить роль (только admin). |
| GET | `/api/products` | catalog-service | Список товаров. |
| GET | `/api/cart` | user-service | Корзина (JWT). |
| POST | `/api/cart` | user-service | Добавить в корзину (JWT). |
| GET | `/api/wishlist` | user-service | Избранное (JWT). |
| POST | `/api/wishlist` | user-service | Добавить в избранное (JWT). |
| POST | `/api/orders` | order-service | Создание заказа. |
| GET | `/api/orders` | order-service | Список заказов пользователя. |
| GET | `/api/orders/:id` | order-service | Получить заказ по id. |
| PATCH | `/api/orders/:id` | order-service | Обновить статус заказа (admin). |

### 8. Auth endpoints (user-service) — коды ответов

| Метод | Путь | 200 | 201 | 400 | 401 | 409 |
|-------|------|-----|-----|-----|-----|-----|
| POST | `/api/auth/register` | — | Created, UserDTO | Валидация | — | Дубль email |
| POST | `/api/auth/login` | TokensDTO | — | Валидация | Неверный email/пароль | — |
| POST | `/api/auth/refresh` | TokensDTO | — | Валидация | Невалидный/истёкший refresh | — |
| GET | `/api/auth/profile` | UserDTO | — | — | Нет/невалидный JWT | — |

### 9. Users endpoints (RBAC) — коды ответов

| Метод | Путь | 200 | 401 | 403 | 404 |
|-------|------|-----|-----|-----|-----|
| GET | `/api/users/me` | UserDTO | Нет/невалидный JWT | — | — |
| GET | `/api/users` | UserDTO[] | Нет/невалидный JWT | Не admin | — |
| PATCH | `/api/users/:id` | UserDTO | Нет/невалидный JWT | Не admin | Пользователь не найден |

---

### 10. Auth endpoints — детальные контракты (user-service)

#### 10.1. POST /api/auth/register

**Request (UserCreateDTO):**
```json
{
  "email": "user@example.com",
  "password": "StrongPassword123"
}
```
- `email` — строка, валидный email, обязательно.
- `password` — строка, минимум 6 символов, обязательно.

**Response 201 Created (UserDTO):**
```json
{
  "id": "clxx1234567890abcdef",
  "email": "user@example.com",
  "role": "user",
  "createdAt": "2025-02-28T12:00:00.000Z"
}
```
Пароль в ответе не возвращается.

**Коды:** `201` — успех, `400`/`422` — ошибки валидации, `409` — дубликат email.

---

#### 10.2. POST /api/auth/login

**Request (UserLoginDTO):**
```json
{
  "email": "user@example.com",
  "password": "StrongPassword123"
}
```

**Response 200 OK (TokensDTO):**
```json
{
  "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Коды:** `200` — успех, `400` — ошибка валидации, `401` — неверный email или пароль.

---

#### 10.3. POST /api/auth/refresh

**Request (тело):** refresh-токен, например в поле `refresh` или в заголовке/cookie (зависит от реализации).
```json
{
  "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response 200 OK (TokensDTO):** новая пара access и refresh (формат как в 10.2).

**Коды:** `200` — успех, `401` — невалидный или истёкший refresh.

---

#### 10.4. GET /api/auth/profile

**Headers:** `Authorization: Bearer <access_token>`.

**Response 200 OK (UserDTO):** объект пользователя без поля password.
```json
{
  "id": "clxx1234567890abcdef",
  "email": "user@example.com",
  "role": "user",
  "createdAt": "2025-02-28T12:00:00.000Z"
}
```

**Коды:** `200` — успех, `401` — отсутствует или невалидный JWT.

---

### 11. Users endpoints — детальные контракты (user-service)

#### 11.1. GET /api/users/me

**Headers:** `Authorization: Bearer <access_token>`.

**Response 200 OK (UserDTO):** текущий пользователь (как в 10.4).

**Коды:** `200` — успех, `401` — не авторизован.

---

#### 11.2. GET /api/users (только admin)

**Headers:** `Authorization: Bearer <access_token>` (роль `admin`).

**Response 200 OK:** массив UserDTO.
```json
[
  {
    "id": "clxx111",
    "email": "admin@example.com",
    "role": "admin",
    "createdAt": "2025-02-28T10:00:00.000Z"
  },
  {
    "id": "clxx222",
    "email": "user@example.com",
    "role": "user",
    "createdAt": "2025-02-28T12:00:00.000Z"
  }
]
```

**Коды:** `200` — успех, `401` — не авторизован, `403` — недостаточно прав (не admin).

---

#### 11.3. PATCH /api/users/:id (только admin)

**Path:** `id` — идентификатор пользователя (cuid).

**Request body:** частичное обновление, например смена роли.
```json
{
  "role": "admin"
}
```
Допустимые значения `role`: `"user"` | `"admin"`.

**Response 200 OK (UserDTO):** обновлённый пользователь.

**Коды:** `200` — успех, `401` — не авторизован, `403` — не admin, `404` — пользователь не найден.

---

### 12. Catalog API (catalog-service)

Базовый префикс: `/api`. Сервис по умолчанию на порту **3002**.

| Метод | Путь | Описание |
|-------|------|----------|
| GET | `/api/products` | Список товаров (фильтры: price, category, brand, inStock). |
| GET | `/api/products/:id` | Товар по id. |
| POST | `/api/products` | Создание товара (для админки). |
| PATCH | `/api/products/:id` | Обновление товара. |
| DELETE | `/api/products/:id` | Удаление товара. |
| GET | `/api/categories` | Список категорий (flat или tree). |
| GET | `/api/categories/:id` | Категория по id. |
| POST | `/api/categories` | Создание категории. |
| PATCH | `/api/categories/:id` | Обновление категории. |
| DELETE | `/api/categories/:id` | Удаление категории. |

Детальные контракты (query-параметры фильтров, тела запросов ProductCreateDTO, CategoryCreateDTO и т.д.) дополняются по мере стабилизации API каталога.

---

### 13. Cart API (user-service)

Корзина привязана к авторизованному пользователю. Все запросы требуют заголовок **`Authorization: Bearer <access_token>`**.

| Метод | Путь | Описание |
|-------|------|----------|
| GET | `/api/cart` | Получить корзину (CartDTO). |
| POST | `/api/cart` | Добавить позицию в корзину (productId, quantity, price). |
| PATCH | `/api/cart/:itemId` | Изменить количество позиции. |
| DELETE | `/api/cart/:itemId` | Удалить позицию из корзины (204). |

**POST /api/cart** — тело: `{ "productId": "string", "quantity": number, "price": number }`. Ответ 200: CartDTO (items, totalAmount, totalQuantity). При повторном добавлении того же productId количество суммируется.

**GET /api/cart** — ответ 200: `{ "items": CartItemDTO[], "totalAmount": number, "totalQuantity": number }`, где CartItemDTO: `{ id, productId, quantity, price }`.

**PATCH /api/cart/:itemId** — тело: `{ "quantity": number }`. Ответ 200: CartDTO.

**Коды:** 200, 204, 401 (не авторизован), 404 (позиция не найдена).

---

### 14. Wishlist API (user-service)

Избранное привязано к авторизованному пользователю. Все запросы требуют **`Authorization: Bearer <access_token>`**.

| Метод | Путь | Описание |
|-------|------|----------|
| GET | `/api/wishlist` | Получить избранное (WishlistDTO). |
| POST | `/api/wishlist` | Добавить товар в избранное (productId). |
| DELETE | `/api/wishlist/:itemId` | Удалить позицию из избранного (204). |

**POST /api/wishlist** — тело: `{ "productId": "string" }`. Ответ 200: WishlistDTO (items: { id, productId }[]).

**GET /api/wishlist** — ответ 200: `{ "items": WishlistItemDTO[] }`.

**Коды:** 200, 204, 401, 404 (позиция не найдена).

---

### 15. Order API (order-service)

Все заказы привязаны к пользователю. На уровне контракта `userId` может передаваться явно в теле/параметрах, но в боевом окружении он берётся из JWT / auth‑gateway.

| Метод | Путь | Описание |
|-------|------|----------|
| POST | `/api/orders` | Создать заказ из списка товаров (корзины). |
| GET | `/api/orders` | Список заказов пользователя. |
| GET | `/api/orders/:id` | Получить заказ по id. |
| PATCH | `/api/orders/:id` | Обновить статус заказа (admin). |

#### 15.1. POST /api/orders

**Request (CreateOrderDTO):**
```json
{
  "userId": "clxx-user-1",
  "currency": "RUB",
  "items": [
    { "productId": "clxx-product-1", "quantity": 2 },
    { "productId": "clxx-product-2", "quantity": 1 }
  ]
}
```

**Response 201/200 (OrderDTO):**
```json
{
  "id": "clxx-order-1",
  "userId": "clxx-user-1",
  "status": "CREATED",
  "currency": "RUB",
  "totalAmount": 2750,
  "items": [
    {
      "id": "clxx-order-item-1",
      "orderId": "clxx-order-1",
      "productId": "clxx-product-1",
      "quantity": 2,
      "price": 1200
    },
    {
      "id": "clxx-order-item-2",
      "orderId": "clxx-order-1",
      "productId": "clxx-product-2",
      "quantity": 1,
      "price": 350
    }
  ],
  "createdAt": "2026-03-06T12:00:00.000Z",
  "updatedAt": "2026-03-06T12:00:00.000Z"
}
```

**Коды:** `201`/`200` — успех, `400` — нет userId или пустые items, `401` — не авторизован (после подключения JWT).

**Интеграция с Nuxt (frontend):** composable `useOrders().createOrder(userId, items, currency)` формирует тело запроса из текущего пользователя (`useAuth().user.id`) и позиций корзины (`useCart().items`), затем вызывает `POST /api/orders`. Ответ (OrderDTO) отображается на странице оформления заказа; при успехе корзина очищается. См. `docs/FRONTEND_FLOW.md`.

#### 15.2. GET /api/orders

Параметры: `userId` (обязателен на данном этапе контракта).

**Response 200:** массив OrderDTO (может возвращаться без вложенных items или с ними — по договорённости).

#### 15.3. GET /api/orders/:id

Возвращает полный OrderDTO с позициями.

Коды: `200`, `404` — заказ не найден.

#### 15.4. PATCH /api/orders/:id (admin)

**Request body:**
```json
{ "status": "PAID" }
```

Допустимые значения `status`: `CREATED`, `PAYMENT_PENDING`, `PAID`, `IN_PROGRESS`, `SHIPPED`, `DELIVERED`, `CANCELLED`.

Коды: `200` — успех, `400` — невалидный статус, `401`/`403` — при подключении RBAC для admin, `404` — заказ не найден.
