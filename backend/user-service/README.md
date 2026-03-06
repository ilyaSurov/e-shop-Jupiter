# user-service

Сервис аутентификации и пользователей (NestJS + Prisma + PostgreSQL).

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

3. **Миграции** (из `backend/user-service`):
   ```powershell
   npm install
   npm run prisma:migrate
   ```
   Скрипт `prisma:migrate` загружает переменные из `.env` через `dotenv-cli`, чтобы миграции работали стабильно на Windows.

4. **Запуск**:
   ```powershell
   npm run start:dev
   ```
