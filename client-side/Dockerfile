# --- Next.js frontend (dev mode: renders on-demand, no build-time API dependency) ---
FROM oven/bun:1

WORKDIR /app

# Install deps first (better layer caching)
COPY package.json bun.lockb ./
RUN bun install --frozen-lockfile

# App source
COPY . .

EXPOSE 3000

# Dev server bound to all interfaces so the published port is reachable.
# Runtime env (SERVER_URL, APP_*) is injected by docker-compose and read on start.
CMD ["sh", "-c", "bun run dev -- -H 0.0.0.0 -p 3000"]
