# ===== 1) Build =====
FROM node:22-alpine AS builder
WORKDIR /app

# Herramientas para compilar deps nativas (bcrypt, sharp, etc.)
RUN apk add --no-cache python3 make g++ pkgconfig

COPY package*.json ./
RUN npm ci

COPY . .
# Prisma Client
RUN npx prisma generate
# Si usas TS:
# RUN npm run build

# ===== 2) Runtime =====
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=8080

# OpenSSL para Prisma en runtime
RUN apk add --no-cache openssl

COPY package*.json ./
RUN npm ci --omit=dev

# Copiamos Prisma y código
COPY --from=builder /app/node_modules/.prisma /app/node_modules/.prisma
COPY --from=builder /app/node_modules/@prisma /app/node_modules/@prisma
COPY --from=builder /app/prisma /app/prisma
COPY --from=builder /app ./

EXPOSE 8080
CMD ["node","index.js"]
