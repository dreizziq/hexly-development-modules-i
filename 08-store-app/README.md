# Экзаменационная практическая работа: магазин

Решения фронтенда, backend и интеграции React с REST API лежат в `client` и `server`. Вариант A («СтепМаркет», обувь) взят из выданного Moodle starter JSON; тестовые логины: `client1`, `client2`, `manager1`, `admin1`.

## Запуск

1. Запустите `docker compose up -d` в этой папке (создаст PostgreSQL и базу `stepmarket`), скопируйте `server/.env.example` в `server/.env` и настройте `DATABASE_URL`.
2. В `server`: `npm install`, `npm run seed`, `npm run dev`.
3. В `client`: скопируйте `.env.example` в `.env`, `npm install`, `npm run dev`.

Клиент получает каталог, категории, авторизацию и заказы через API; браузер хранит только пользователя. Seed загружает пользователей, категории, товары и исходные заказы из `client/src/data.json`. Сервер проверяет остатки и роли, считает скидку клиенту без активных заказов за 30 дней, списывает остатки при создании заказа и возвращает их при отмене. `manager` видит все заказы; `admin` также может их просматривать. `client` ограничен своими заказами.

## API

- `POST /api/auth/login` `{ login }`
- `GET /api/categories`, `GET /api/products?search=&categoryId=&sort=`
- `GET /api/products/:id`
- `GET /api/orders`, `POST /api/orders` `{ items: [{ productId, quantity }] }`
- `PATCH /api/orders/:id/cancel`

Фронтенд использует `VITE_API_URL`; backend берёт PostgreSQL URL из переменной `DATABASE_URL`. Секреты в репозиторий не добавлять.
