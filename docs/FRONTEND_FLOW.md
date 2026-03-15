# Фронтенд-поток (Nuxt SSR)

Этот документ описывает поток загрузки и взаимодействия пользователя с фронтендом «Юпитер» (Nuxt 3 SSR): главная, каталог, авторизация, корзина и оформление заказа.

## 1. Загрузка приложения

- При первом заходе Nuxt рендерит страницу на сервере (SSR) и отдаёт HTML. На клиенте подключается Vue, гидрация.
- В `layouts/default.vue` при `onMounted` вызываются:
  - `useAuth().initFromStorage()` — восстановление JWT и пользователя из `localStorage`;
  - `useCart().initFromStorage()` — восстановление корзины из `localStorage`.
- Хедер (AppHeader) показывает: Каталог, Корзину (с счётчиком), для гостя — Вход/Регистрация, для авторизованного — Профиль и Выйти.

## 2. Главная (pages/index.vue)

- Слайдер (AppSlider), блоки «Для клиентов», «О нас», «Контакты», «FAQ».
- Виджет обратной связи (FeedbackForm) закреплён в layout и доступен на всех страницах.
- SEO: `useHead` задаёт title и description.

## 3. Каталог (pages/catalog.vue)

- Запрос к catalog-service: `GET /api/products` с опциональными query-параметрами:
  - `priceFrom`, `priceTo`, `categoryId`, `brand`, `inStock=true`.
- Реализовано через composable `useCatalog().getProducts(query)`.
- Сетка карточек товаров (ProductCard). В карточке — кнопка «В корзину», добавляющая позицию в локальную корзину (localStorage и state).

## 4. Страница товара (pages/product/[id].vue)

- `GET /api/products/:id` через `useCatalog().getProduct(id)`.
- Отображение названия, цены, наличия, описания. Кнопка «В корзину» вызывает `useCart().addItem(productId, 1, price)`.

## 5. Авторизация

- **Вход (pages/auth/login.vue):** форма email/пароль → `useAuth().login(email, password)` → `POST /api/auth/login` (user-service). При успехе:
  - токены сохраняются в `localStorage` и state;
  - вызывается `useCart().syncToServer()` — синхронизация текущей корзины из localStorage в `/api/cart` (последовательные `POST /api/cart` по каждой позиции);
  - затем `useCart().loadFromServer()` — подгрузка актуальной корзины с сервера;
  - редирект на главную.
- **Регистрация (pages/auth/register.vue):** форма → `useAuth().register(email, password)` → `POST /api/auth/register`, затем автоматический вход по той же логике.
- **Восстановление пароля (pages/auth/lost-password.vue):** заглушка, функционал планируется с notification-service.

## 6. Корзина (pages/cart.vue)

- Данные из `useCart()`: `items`, `totalQuantity`, `totalAmount`.
- Для гостя корзина хранится только в `localStorage` (и в state после `initFromStorage`).
- Для авторизованного после логина корзина синхронизирована с `/api/cart`; при необходимости можно вызывать `loadFromServer()` при открытии страницы корзины.
- Редактирование: изменение количества, удаление позиции через `setQuantity`, `removeItem` (обновляют state и localStorage; при наличии авторизации при следующем запросе к серверу можно дополнительно синхронизировать).
- Кнопка «Оформить заказ» ведёт на `/checkout`.

## 7. Оформление заказа (pages/checkout.vue)

- Если корзина пуста — сообщение и ссылка в корзину.
- Если пользователь не авторизован — предложение войти (ссылка на `/auth/login`).
- Если авторизован:
  - перед созданием заказа вызывается `useCart().syncToServer()` (актуализация корзины на сервере);
  - затем `useOrders().createOrder(userId, items, 'RUB')` → `POST /api/orders` (order-service) с телом `{ userId, items: [{ productId, quantity }], currency: 'RUB' }`;
  - при успехе отображается созданный заказ (id, status), корзина очищается (`clearCart()`), ссылка «Мои заказы» ведёт в личный кабинет.

**Последовательность (sequence):**  
localStorage (корзина гостя) → при логине sync on login → запросы к `/api/cart` → при оформлении заказа запрос к `/api/orders`.

## 8. Личный кабинет (pages/user/profile.vue)

- Доступ только для авторизованных (middleware `auth`).
- Отображение email и роли из `useAuth().user`.
- Список заказов: `useOrders().getOrders(userId)` → `GET /api/orders?userId=...`. Ссылки на детали заказа (страница заказа может быть добавлена отдельно).

## 9. Админка (pages/admin/index.vue)

- Каркас: заголовок и текст о том, что полная реализация — на следующем этапе. Фактическая защита по роли admin и разделы (Dashboard, каталог, заказы, пользователи) не реализованы.

## 10. Переменные окружения

- `NUXT_PUBLIC_API_USER_URL` — базовый URL user-service (например `http://localhost:3001/api`);
- `NUXT_PUBLIC_API_CATALOG_URL` — catalog-service (`http://localhost:3002/api`);
- `NUXT_PUBLIC_API_ORDER_URL` — order-service (`http://localhost:3003/api`).

Используются в `useRuntimeConfig().public` и в composables для формирования URL запросов.
