# Application Launch Instructions

## Prerequisites

- Node.js and npm
- Docker (for MongoDB, PostgreSQL, RabbitMQ, fake SMTP)
- Run all commands from the `project/` directory (the Nx workspace root).

Install dependencies once:

```sh
npm install
```

## Environment files

Copy the example files and adjust values as needed. `.env` files are gitignored.

| Service | Environment file | Example |
| --- | --- | --- |
| user | `apps/user/user.env` | `apps/user/user.env.example` |
| post | `apps/post/post.env` | `apps/post/post.env.example` |
| notification | `apps/notification/notification.env` | `apps/notification/notification.env-example` (contains a trailing invisible character in the filename) |
| storage | `libs/app/core/storage-config/.env` | `libs/app/core/storage-config/.env.example` |
| Prisma (post DB) | `libs/app/core/post/models/prisma/.env` | `libs/app/core/post/models/prisma/.env-example` |

For the post service, set `DATABASE_URL` (for example
`postgres://postgres:postgres@localhost:5432/post_db`) in
`libs/app/core/post/models/prisma/.env` for Prisma CLI commands and in
`apps/post/post.env` for the running application.

## Start infrastructure

Each service has its own Docker Compose file with environment-variable-driven
credentials. Start them from their directories, passing the matching env file:

```sh
# User service (MongoDB, port 27017)
cd apps/user
docker compose --file ./docker-compose.dev.yml --env-file ./user.env up -d
cd ../..

# Storage service (MongoDB, port 27018)
cd apps/storage
docker compose --file ./docker-compose.dev.yml --env-file ../../libs/app/core/storage-config/.env up -d
cd ../..

# Notification service (MongoDB 27019, RabbitMQ 5672, fake SMTP 8025/1083)
cd apps/notification
docker compose --file ./docker-compose.dev.yml --env-file ./notification.env up -d
cd ../..

# Post service (PostgreSQL 5432, pgAdmin 5050)
cd apps/post
docker compose --file ./docker-compose.dev.yml --env-file ./post.env up -d
cd ../..
```

The notification stack provides RabbitMQ on `localhost:5672`, which the user
and post services use for publishing messages.

## Prepare the post database (Prisma)

```sh
npx nx run @project/post:db:generate
npx nx run @project/post:db:migrate
npx nx run @project/post:db:seed
```

`db:seed` is optional (adds sample data). Run `db:generate` again after any
change to `libs/app/core/post/models/prisma/schema.prisma`.

## Run the services

Start each service in a separate terminal:

```sh
npx nx serve user          # http://localhost:3333/api, Swagger: /spec
npx nx serve post          # http://localhost:3334/api, Swagger: /spec
npx nx serve storage       # http://localhost:3000/api, Swagger: /spec
npx nx serve notification  # http://localhost:3002/api, Swagger: /spec
npx nx serve api-gateway   # http://localhost:3000/api, Swagger: /spec
```

The API Gateway proxies to the services using the URLs in
`apps/api-gateway/src/app/app.config.ts` (user on 3333, post on 3334,
notification on 3002), so start the backend services before using the gateway.

## Checks

```sh
npx nx lint <project>
npx nx typecheck <project>
npx nx test <project>
```

Replace `<project>` with `@project/user`, `@project/post`,
`@project/storage`, `@project/notification`, or `@project/api-gateway`.
