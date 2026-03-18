## =B5@=5B<03078= AB@>8B5;L=KE <0B5@80;>2 ".?8B5@"

**".?8B5@"**  CG51=>?@0:B8G5A:89 ?@>5:B 8=B5@=5B<03078=0 AB@>8B5;L=KE 8 >B45;>G=KE <0B5@80;>2 A A>2@5<5==>9 0@E8B5:BC@>9 (NestJS<8:@>A5@28AK, Nuxt 3 SSR, >B45;L=0O 04<8=:0, Redis, RabbitMQ 8 Docker8=D@0AB@C:BC@0). @>5:B 704C<0= :0: 48?;><=0O @01>B0 8 @5?>78B>@89 4;O ?>@BD>;8> =0 GitHub.

### "5E=>;>38G5A:89 AB5:

- **Backend**: Node.js, NestJS (<8:@>A5@28AK), Prisma, PostgreSQL.
- **MH 8 A5AA88**: Redis.
- **G5@548 8 A>1KB8O**: RabbitMQ.
- **$@>=B5=4 (>A=>2=>9 A09B)**: Vue 3 + Nuxt 3 (SSR) 4;O SEO4@C65AB25==>3> :0B0;>30 8 AB@0=8F.
- **4<8=:0**: >B45;L=>5 SPA =0 Vue 3.
- **=D@0AB@C:BC@0**: Docker + dockercompose, Nginxproxy (=0 A;54CNI8E MB0?0E).

### @E8B5:BC@0 <>=>@5?>78B>@8O

- `backend/`  <8:@>A5@28AK:
  - `user-service`  0CB5=B8D8:0F8O, ?>;L7>20B5;8, @>;8.
  - `catalog-service`  B>20@K, :0B53>@88, 1@5=4K, D8;LB@K.
  - `order-service`  :>@78=0 8 70:07K.
  - `payment-stub`  703;CH:0 ?;0BQ6=KE ?@>20945@>2.
  - `notification-service`  A>1KB8O 8 0=0;8B8:0.
- `frontend/`  Nuxt 3 SSRA09B.
- `admin/`  04<8=?0=5;L (Vue SPA).
- `docker/`  `docker-compose.yml` 8 8=D@0AB@C:BC@0.
- `migrations/`  Prisma<83@0F88.
- `libs/`  >1I85 DTO/<>45;8.
- `docs/`  B5E=8G5A:0O 4>:C<5=B0F8O (0@E8B5:BC@0, API, ?>B>:8 0CB5=B8D8:0F88, :>@78=K, ?;0B568 8 B.4.).

### >:0;L=K9 70?CA: (G5@=>2>9)

0 B5:CI5< MB0?5 ?>43>B>2;5= 107>2K9 `docker-compose.yml` A 8=D@0AB@C:BC@>9  8 1@>:5@>2 A>>1I5=89.

1. #AB0=>28B5 Docker 8 Docker Compose.
2.  :>@=5 @5?>78B>@8O 2K?>;=8B5 :><0=4C:

   ```bash
   docker-compose -f docker/docker-compose.yml up
   ```

3. C4CB ?>4=OBK :>=B59=5@K:
   - PostgreSQL (`postgres`),
   - Redis (`redis`),
   - RabbitMQ A web8=B5@D59A>< (`rabbitmq`).

Backend‑сервисы, Nuxt‑фронтенд и админка создаются по шагам из `TODO.md`. README дополняется по мере готовности разделов, API и инфраструктуры.

---

### Frontend (Nuxt SSR)

Фронтенд интернет‑магазина расположен в каталоге `frontend/`. Используется **Nuxt 3** с SSR для SEO.

**Запуск (локально):**

1. Перейти в каталог фронтенда:
   ```bash
   cd frontend
   ```
2. Установить зависимости:
   ```bash
   npm install
   ```
3. При необходимости скопировать переменные окружения:
   ```bash
   cp .env.example .env
   ```
   В `.env` задаются базовые URL API (по умолчанию — локальные порты):
   - `NUXT_PUBLIC_API_USER_URL=http://localhost:3001/api`
   - `NUXT_PUBLIC_API_CATALOG_URL=http://localhost:3002/api`
   - `NUXT_PUBLIC_API_ORDER_URL=http://localhost:3003/api`
4. Запустить dev‑сервер:
   ```bash
   npm run dev
   ```
   Приложение будет доступно по адресу (как правило) `http://localhost:3000`.

**Основные страницы:**

- **Главная** (`/`) — слайдер, блоки «Для клиентов», «О нас», контакты, FAQ, виджет обратной связи.
- **Каталог** (`/catalog`) — список товаров с фильтрами по цене, бренду, наличию; запросы к catalog-service.
- **Страница товара** (`/product/:id`) — карточка товара, кнопка «В корзину».
- **Корзина** (`/cart`) — позиции из localStorage с синхронизацией с `/api/cart` после логина.
- **Оформление заказа** (`/checkout`) — подтверждение и создание заказа через `POST /api/orders`.
- **Авторизация** — вход (`/auth/login`), регистрация (`/auth/register`), восстановление пароля (`/auth/lost-password` — заглушка).
- **Личный кабинет** (`/user/profile`) — данные пользователя и список заказов (требуется вход).
- **Админка** (`/admin`) — каркас; полная реализация отложена.

Подробный поток работы фронтенда (загрузка, каталог, auth, корзина, checkout) описан в `docs/FRONTEND_FLOW.md`.

---

### Admin Panel (SPA)

Vue 3 SPA at dmin/. Start: cd admin && npm run dev => http://localhost:5173

Sections: Dashboard, Products, Categories, Orders, Users, Settings.
Access: admin role only. Docs: docs/ADMIN_API.md
