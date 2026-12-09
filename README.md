# BizningDoner

Restaurant ordering and dispatch software with a Telegram Mini App for customers, a web menu dashboard, an Android kitchen display, and Telegram bots for dispatch and customer support.

## Local development

Install Bun and Docker Compose. Use the service-level `.env.example` files to configure development credentials, then run:

```sh
bun install --frozen-lockfile
docker compose up -d
bun run backend:migrate
bun run backend:dev
```

Run `bun run mini-app:dev` or `bun run admin-app:dev` to start the web interfaces. Open `android-kds/` separately in Android Studio.

The backend uses Express, PostgreSQL, Redis, and Socket.IO. Shared TypeScript contracts live in `packages/shared-contracts/`. Use a dedicated development database and test Telegram bots.
