# --- NestJS API ---
FROM node:20-slim

# Prisma needs OpenSSL + CA certs; python3/make/g++ let argon2 build if no prebuilt
RUN apt-get update -y \
	&& apt-get install -y --no-install-recommends openssl ca-certificates python3 make g++ \
	&& rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Install deps first (better layer caching)
COPY package.json yarn.lock ./
RUN yarn install --network-timeout 600000

# App source
COPY . .

# Generate Prisma client for this platform and build the Nest app
RUN npx prisma generate
RUN yarn build

EXPOSE 5000

# Apply the schema to the DB (no migrations in this repo), then start
CMD ["sh", "-c", "npx prisma db push --skip-generate --accept-data-loss && node dist/main"]
