# Admin API — Jupiter E-Shop

Все эндпоинты `/api/admin/*` защищены:
- **JWT Bearer Token** (`Authorization: Bearer <token>`)
- **Роль**: только `admin` (`role === 'admin'` в payload токена)

---

## Roles & Permissions

| Роль    | Описание                                               |
|---------|--------------------------------------------------------|
| `admin` | Полный доступ ко всем `/api/admin/*` эндпоинтам        |
| `user`  | Только свои данные, заказы, корзина, избранное         |
| `manager` | Зарезервировано на будущее (пока не реализовано)     |

**Ошибки авторизации:**
- `401 Unauthorized` — токен отсутствует или истёк
- `403 Forbidden` — токен валиден, но роль недостаточна

---

## User Service (port 3001)

### GET /api/admin/users

Список пользователей с пагинацией и фильтрацией.

**Query параметры:**
| Параметр   | Тип      | Описание                         |
|------------|----------|----------------------------------|
| `page`     | number   | Страница (default: 1)            |
| `limit`    | number   | Записей на страницу (default: 20, max: 100) |
| `search`   | string   | Поиск по email (icontains)       |
| `role`     | string   | Фильтр по роли: `user` / `admin` |
| `isBlocked`| boolean  | Фильтр заблокированных: `true`/`false` |

**Response 200:**
```json
{
  "data": [
    {
      "id": "cuid",
      "email": "user@example.com",
      "role": "user",
      "isBlocked": false,
      "createdAt": "2025-01-01T00:00:00.000Z"
    }
  ],
  "total": 42,
  "page": 1,
  "limit": 20
}
```

**Ошибки:** 400, 401, 403

---

### GET /api/admin/users/:id

Детали пользователя по ID.

**Response 200:** `UserDTO` (см. выше без пагинации)

**Ошибки:** 401, 403, 404

---

### PATCH /api/admin/users/:id

Изменить роль или статус блокировки пользователя.

**Body:**
```json
{
  "role": "admin",
  "isBlocked": true
}
```

**Правила:**
- `role` — только `user` или `admin`
- `isBlocked` — boolean

**Response 200:** обновлённый `UserDTO`

**Ошибки:** 400, 401, 403, 404

---

## Catalog Service (port 3002)

### GET /api/admin/products

Список товаров с пагинацией, фильтрацией и сортировкой.

**Query параметры:**
| Параметр     | Тип     | Описание                                |
|--------------|---------|-----------------------------------------|
| `page`       | number  | Страница (default: 1)                   |
| `limit`      | number  | Записей (default: 20)                   |
| `search`     | string  | Поиск по name / sku                     |
| `categoryId` | string  | Фильтр по категории                     |
| `brand`      | string  | Фильтр по бренду                        |
| `inStock`    | boolean | `true` — только в наличии               |
| `priceFrom`  | number  | Цена от                                 |
| `priceTo`    | number  | Цена до                                 |
| `orderBy`    | string  | `id`, `name`, `price`, `createdAt`      |
| `order`      | string  | `asc` / `desc`                          |

**Response 200:**
```json
{
  "data": [...],
  "total": 100,
  "page": 1,
  "limit": 20
}
```

---

### POST /api/admin/products

Создать товар.

**Body:** `ProductCreateDTO`
```json
{
  "name": "Цемент М500",
  "price": 450.00,
  "inStock": 100,
  "description": "...",
  "mainImage": "https://...",
  "categoryId": "cuid",
  "sku": "CEM-500-50",
  "brand": "LafargeHolcim",
  "characteristics": { "weight": 50, "packaging": "мешок" }
}
```

**Response 201:** созданный `ProductDTO`

**Ошибки:** 400, 401, 403

---

### PATCH /api/admin/products/:id

Обновить товар (частичный).

**Body:** любые поля из `ProductCreateDTO`

**Response 200:** обновлённый `ProductDTO`

**Ошибки:** 400, 401, 403, 404

---

### DELETE /api/admin/products/:id

Удалить товар.

**Response 204:** No Content

**Ошибки:** 401, 403, 404

---

### GET /api/admin/categories

Список категорий (flat list с `parentId`).

**Query параметры:**
| Параметр | Тип    | Описание                           |
|----------|--------|------------------------------------|
| `search` | string | Поиск по name                      |
| `type`   | string | `root` — только корневые, `sub` — дочерние |

**Response 200:** массив `CategoryDTO`
```json
[
  {
    "id": "cuid",
    "name": "Цемент",
    "slug": "cement",
    "parentId": null,
    "description": "...",
    "createdAt": "...",
    "updatedAt": "..."
  }
]
```

---

### POST /api/admin/categories

Создать категорию.

**Body:**
```json
{
  "name": "Сухие смеси",
  "slug": "dry-mixes",
  "parentId": "cuid-parent",
  "description": "..."
}
```

---

### PATCH /api/admin/categories/:id

Обновить категорию.

**Body:** любые поля из create

---

### DELETE /api/admin/categories/:id

Удалить категорию. Возвращает `400` если есть подкатегории.

**Response 204:** No Content

---

## Order Service (port 3003)

### GET /api/admin/orders

Список заказов с фильтрацией.

**Query параметры:**
| Параметр    | Тип    | Описание                               |
|-------------|--------|----------------------------------------|
| `page`      | number | Страница (default: 1)                  |
| `limit`     | number | Записей (default: 20)                  |
| `status`    | string | Фильтр по статусу (`CREATED`, `PAID`…) |
| `userId`    | string | Фильтр по userId                       |
| `startDate` | string | ISO дата начала периода                |
| `endDate`   | string | ISO дата конца периода                 |
| `orderBy`   | string | `createdAt` / `totalAmount`            |
| `order`     | string | `asc` / `desc`                         |

**Response 200:**
```json
{
  "data": [...],
  "total": 55,
  "page": 1,
  "limit": 20
}
```

---

### GET /api/admin/orders/:id

Детали заказа с товарами.

**Response 200:** `OrderDTO` с полем `items`
```json
{
  "id": "cuid",
  "userId": "cuid",
  "status": "PAID",
  "totalAmount": 12500.00,
  "currency": "RUB",
  "createdAt": "...",
  "items": [
    { "id": "...", "productId": "...", "quantity": 2, "price": 450.00 }
  ]
}
```

---

### PATCH /api/admin/orders/:id

Изменить статус заказа.

**Body:**
```json
{ "status": "PAID" }
```

**Допустимые переходы:**
```
CREATED → PAYMENT_PENDING → PAID → IN_PROGRESS → SHIPPED → DELIVERED
CREATED/PAYMENT_PENDING/PAID/IN_PROGRESS → CANCELLED
```

**Ошибки:**
- `400` — недопустимый переход статуса (с описанием)
- `401` — не авторизован
- `403` — нет прав
- `404` — заказ не найден

Все переходы логируются в `stdout` в формате:
```
[AdminAudit] Order <id>: CREATED → PAYMENT_PENDING
```
