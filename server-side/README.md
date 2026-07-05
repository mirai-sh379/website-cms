# E-commerce API (server-side)

Backend for a multi-tenant e-commerce marketplace. One deployment hosts many
independent stores; each store owner manages their own catalog and statistics,
while shoppers browse a unified storefront and place orders.

## Stack

- **NestJS 10** — module-per-feature structure (`Controller` / `Service` / `Dto`)
- **Prisma 5 + PostgreSQL** — data layer
- **JWT auth** (`@nestjs/jwt`, `passport-jwt`) — access token (Bearer) + refresh token (httpOnly cookie)
- **OAuth** — Google (`passport-google-oauth20`)
- **argon2** — password hashing
- **multer + serve-static** — image uploads served from `/uploads`

## Getting started

```bash
yarn install
npx prisma generate
npx prisma db push        # apply the schema to your database
yarn start:dev            # http://localhost:5000
```

## Scripts

```bash
yarn start                # run
yarn start:dev            # run in watch mode
yarn build                # production build
yarn start:prod           # run the built app (node dist/main)
yarn lint                 # eslint --fix
yarn test                 # unit tests
```

## Environment (`.env`)

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret for signing JWT access/refresh tokens |
| `CLIENT_URL` | Frontend origin (CORS + OAuth redirects) |
| `SERVER_URL` | Public URL of this API (OAuth callbacks) |
| `SERVER_DOMAIN` | Cookie domain for the refresh token |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth credentials |

## Modules

`auth`, `user`, `store`, `product`, `category`, `color`, `review`, `order`,
`statistics`, `file` — see `src/` and the Prisma schema in `prisma/schema.prisma`.
