<h1 align="center">🛍️ Multi-Tenant E-Commerce CMS</h1>

<p align="center">
  A full-stack marketplace CMS I built to go deep on a <b>production-shaped</b> stack:
  a <b>NestJS + Prisma</b> API and a <b>Next.js 14</b> client where any user can spin up their own
  store and manage it end to end — products, categories, colors, reviews and statistics —
  with JWT + Google auth, a persistent cart and a storefront, all in TypeScript.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Next.js_14-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white" alt="NestJS" />
  <img src="https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white" alt="Prisma" />
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square" alt="License: MIT" />
  <img src="https://img.shields.io/badge/platform-web-lightgrey?style=flat-square" alt="Platform" />
</p>

<p align="center">
  <img src="docs/screenshots/home.png"       width="24%" alt="Storefront home with hero, categories and product grid" />
  <img src="docs/screenshots/product.png"     width="24%" alt="Product detail with reviews and add to cart" />
  <img src="docs/screenshots/dashboard.png"   width="24%" alt="Per-store admin dashboard with statistics" />
  <img src="docs/screenshots/products.png"    width="24%" alt="Admin products table with CRUD" />
</p>

---

## Table of contents

- [Features](#-features)
- [Tech stack](#-tech-stack)
- [Architecture](#-architecture)
- [Getting started](#-getting-started)
- [Environment variables](#-environment-variables)
- [API overview](#-api-overview)
- [Project structure](#-project-structure)
- [License](#-license)

---

## ✨ Features

- 🏬 **Multi-tenant stores** — any user can create and own multiple stores and manage each one independently (`storeId` is the tenant key across products, categories, colors, reviews and orders)
- 🔐 **Auth** — email/password (argon2-hashed) **and** Google OAuth; JWT access token + an httpOnly refresh-token cookie with silent refresh
- 🛒 **Storefront** — catalog, product pages, category pages, most-popular & similar products
- 🔎 **Search** — debounced product search
- ❤️ **Favorites** — toggle favorites, synced to the server
- 🧺 **Cart** — persistent cart (redux-persist) with quantity controls and a live total
- 🧾 **Checkout** — places an order and marks it paid, then routes to a thank-you page *(this build ships without an external payment provider)*
- 📊 **Admin panel** — a dedicated per-store dashboard: CRUD for products, categories and colors, review moderation and store settings
- 📈 **Statistics** — revenue, recent customers and charts (Recharts)
- ⭐ **Reviews & ratings** — customers review products; owners moderate them
- 🖼️ **File uploads** — product/store images via Multer, served statically from the API

---

## 🧱 Tech stack

| Layer        | Technologies |
|--------------|--------------|
| **Frontend** | Next.js 14 (App Router), React 18, TypeScript |
| **UI**       | shadcn/ui (Radix UI), Tailwind CSS, SASS, Lucide icons |
| **State**    | Redux Toolkit + redux-persist (cart), TanStack Query (server data), TanStack Table (admin tables) |
| **Forms**    | React Hook Form + Zod |
| **Charts**   | Recharts |
| **Backend**  | NestJS 10, Prisma 5, class-validator |
| **Auth**     | Passport (JWT + Google OAuth), argon2 |
| **Uploads**  | Multer + `@nestjs/serve-static` |
| **Database** | PostgreSQL |
| **Tooling**  | Bun (client), Yarn (server), Docker Compose |

---

## 🏗️ Architecture

A Next.js client talks to a NestJS REST API over JSON. The API owns all business logic and
persists to Postgres through Prisma; the client is split into a public **storefront** and a
per-store **admin panel**.

**Client (Next.js App Router).** Routes are grouped into `(root)` — the storefront (home,
product, category, explorer, favorites, checkout) — and `store/[storeId]` — the admin panel for
a single store. Server data (products, categories, profile, statistics) is fetched and cached
with TanStack Query, admin lists use TanStack Table, and the shopping cart lives in Redux Toolkit,
persisted to storage with redux-persist so it survives reloads. A single axios instance handles
every call: a request interceptor attaches the JWT access token, and a response interceptor
transparently rotates it via `POST /auth/login/access-token` (using the refresh cookie) and
retries the request when the token has expired.

**API (NestJS).** Feature modules — `auth`, `user`, `store`, `product`, `category`, `color`,
`review`, `order`, `statistics`, `file` — each follow a controller → service → Prisma layering.
Protected routes are guarded by a JWT strategy that resolves the current user from the bearer
token; passwords are hashed with argon2, and sessions pair a short-lived access token with a
longer-lived refresh token stored as an httpOnly cookie. Google OAuth is wired through Passport.

**Multi-tenancy, data & media.** Prisma maps the domain to PostgreSQL — `User` owns many `Store`,
and each `Store` owns its `Product` / `Category` / `Color` / `Review` / `OrderItem`, with a
many-to-many favorites relation between users and products. Every store-scoped write is keyed by
`storeId`. Product and store images are uploaded through Multer and served as static files from
`/uploads`; the Next.js app rewrites `/uploads/*` to the API so images work seamlessly in dev.

---

## 🚀 Getting started

> The API and the web client are two separate apps (Yarn + Bun respectively).
> You can run everything with Docker Compose, or set the two up manually.

### Prerequisites

- **Node.js** ≥ 18
- **Bun** (client) and **Yarn** (server)
- **Docker** (for PostgreSQL / the full stack) — or a local PostgreSQL 16
- A **Google OAuth** client (optional — only needed for “Continue with Google”)

### Option A — Docker Compose (whole stack)

```bash
# from the repo root — builds db + API + web
docker compose up --build

# web    → http://localhost:3000
# API    → http://localhost:5000
# db     → localhost:5433  (Postgres, mapped off 5432 to avoid clashes)
```

> On first boot the API creates the schema; import the sample data from `db/` if you want demo
> content (see below). Google login needs real keys — the compose file ships with placeholders.

### Option B — Manual

**1. Backend — NestJS API (`server-side/`)**

```bash
cd server-side
yarn install

# start a PostgreSQL instance (or use your own and update DATABASE_URL)
docker run -d --name shop-postgres \
  -e POSTGRES_PASSWORD=123456 -e POSTGRES_USER=postgres \
  -e POSTGRES_DB=shop -p 5432:5432 postgres:16-alpine

# create server-side/.env (see the table below), then:
npx prisma generate
npx prisma db push            # create tables from prisma/schema.prisma
yarn start:dev                # → http://localhost:5000
```

**2. Frontend — Next.js (`client-side/`)**

```bash
cd client-side
bun install

# create client-side/.env (see the table below), then:
bun dev                       # → http://localhost:3000
```

> **Sample data:** `db/` holds CSV exports of demo stores, categories, colors, products and
> reviews. Import them into the matching Postgres tables (e.g. with `psql \copy` or a GUI) to get
> a populated storefront to click around.

---

## 🔑 Environment variables

**`server-side/.env`**

| Variable               | Example                                                     | Description                          |
|------------------------|-------------------------------------------------------------|--------------------------------------|
| `DATABASE_URL`         | `postgresql://postgres:123456@localhost:5432/shop?schema=public` | PostgreSQL connection string   |
| `JWT_SECRET`           | `a-long-random-secret`                                      | Secret for signing JWTs              |
| `CLIENT_URL`           | `http://localhost:3000`                                     | Allowed CORS origin (the web client) |
| `SERVER_URL`           | `http://localhost:5000`                                     | Public API base URL                  |
| `SERVER_DOMAIN`        | `localhost`                                                 | Cookie domain for the refresh token  |
| `GOOGLE_CLIENT_ID`     | `...apps.googleusercontent.com`                             | Google OAuth client id (optional)    |
| `GOOGLE_CLIENT_SECRET` | `...`                                                       | Google OAuth client secret (optional)|

**`client-side/.env`**

| Variable      | Example                  | Description                              |
|---------------|--------------------------|------------------------------------------|
| `APP_ENV`     | `development`            | App environment                          |
| `APP_URL`     | `http://localhost:3000`  | Public web app URL                       |
| `APP_DOMAIN`  | `localhost`              | Cookie domain                            |
| `SERVER_URL`  | `http://localhost:5000`  | API base URL (inlined into the bundle)   |

> Never commit real secrets — commit a `.env.example` with placeholders instead.

---

## 📡 API overview

Routes are served from the root (no global prefix). 🔒 = requires a Bearer access token.

| Method | Endpoint                                    | Description                                   |
|--------|---------------------------------------------|-----------------------------------------------|
| POST   | `/auth/register` · `/auth/login`            | Register / login → user + `accessToken` (refresh set as cookie) |
| POST   | `/auth/login/access-token`                  | Rotate tokens from the refresh cookie         |
| POST   | `/auth/logout`                              | Clear the refresh cookie                      |
| GET    | `/auth/google` · `/auth/google/callback`    | Google OAuth flow                             |
| GET    | `/products?searchTerm=`                     | List / search products                        |
| GET    | `/products/by-id/:id` · `/products/similar/:id` | Product by id · similar products          |
| GET    | `/products/by-category/:categoryId` · `/products/most-popular` | Products by category · most popular |
| GET    | 🔒 `/products/by-storeId/:storeId`          | Products of a store (owner)                   |
| POST   | 🔒 `/products/:storeId` · PUT/DELETE `/products/:id` | Create / update / delete a product    |
| GET    | 🔒 `/categories/by-storeId/:storeId` · `/colors/by-storeId/:storeId` | Store categories · colors  |
| POST   | 🔒 `/categories/:storeId` · `/colors/:storeId` | Create category / color                    |
| GET    | 🔒 `/reviews/by-storeId/:storeId`           | Store reviews                                 |
| POST   | 🔒 `/reviews/:productId/:storeId`           | Leave a review                                |
| GET    | 🔒 `/stores/by-id/:id`                      | Store by id (owner)                           |
| POST   | 🔒 `/stores` · PUT/DELETE `/stores/:id`     | Create / update / delete a store              |
| GET    | 🔒 `/statistics/main/:storeId` · `/statistics/middle/:storeId` | Store dashboard stats       |
| GET    | 🔒 `/users/profile`                         | Current user + favorites                      |
| PATCH  | 🔒 `/users/profile/favorites/:productId`    | Toggle a favorite                             |
| POST   | 🔒 `/orders/place`                          | Place an order (marked paid)                  |
| POST   | 🔒 `/files?folder=`                         | Upload image files                            |

> A ready-to-import request collection lives in [`Insomnia_2024-07-24.json`](./Insomnia_2024-07-24.json).

---

## 📂 Project structure

```
website-cms/
├─ client-side/                # Next.js 14 storefront + admin panel (Bun)
│  └─ src/
│     ├─ app/
│     │  ├─ (root)/            # storefront: home, product, category, explorer, dashboard, thanks
│     │  ├─ auth/              # login / register
│     │  └─ store/[storeId]/   # per-store admin: products, categories, colors, reviews, statistics, settings
│     ├─ components/           # ui/ (shadcn) + layouts/
│     ├─ services/             # axios instance, interceptors, API services
│     ├─ hooks/                # TanStack Query hooks + typed redux hooks
│     ├─ store/                # Redux cart slice
│     └─ config/               # api/url config, SEO constants
├─ server-side/                # NestJS API (Yarn)
│  ├─ src/
│  │  ├─ auth/ user/ store/ product/ category/ color/ review/ order/ statistics/ file/
│  │  └─ prisma.service.ts
│  ├─ prisma/schema.prisma
│  └─ uploads/                 # static product / store images
├─ db/                         # CSV seed exports (demo data)
├─ docs/screenshots/           # images used in this README
└─ docker-compose.yml          # db + API + web
```

---

## 📄 License

[MIT](./LICENSE) — free to learn from and build on.

Built by **Volodymyr**.
