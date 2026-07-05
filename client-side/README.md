# E-commerce marketplace (client-side)

Frontend for a multi-tenant e-commerce marketplace: a public storefront for
shoppers and a per-store admin panel (`/store/[storeId]`) for store owners.

## Stack

- **Next.js 14** (App Router, RSC + ISR)
- **React 18**
- **TanStack Query** — server state; **TanStack Table** — data tables
- **Redux Toolkit + redux-persist** — shopping cart
- **shadcn/ui** (Radix + Tailwind) + SCSS modules
- **react-hook-form** — forms; **recharts** — statistics
- **axios** — API client with token injection + 401 auto-refresh

## Getting started

```bash
bun install
bun dev                   # http://localhost:3000
```

> Requires the API (`server-side`) running on `SERVER_URL` (default
> `http://localhost:5000`).

## Scripts

```bash
bun dev                   # dev server
bun run build             # production build
bun run start             # run the built app
bun run lint              # next lint
```

## Environment (`.env`)

| Variable | Purpose |
| --- | --- |
| `APP_ENV` | Environment name |
| `APP_URL` | Public URL of this app |
| `APP_DOMAIN` | Cookie domain |
| `SERVER_URL` | Base URL of the backend API |

## Structure

- `src/app` — App Router pages: `(root)` storefront + `store/[storeId]` admin
- `src/components` — UI library (`ui/`) and layouts (`layouts/`)
- `src/services` + `src/hooks/queries` — API clients and TanStack Query hooks
- `src/store` — Redux cart; `src/shared/types` — shared TypeScript types
