# ===== 1) Build =====
FROM node:22-alpine AS builder
WORKDIR /app

# Toolchain por si hay deps nativas (bcrypt/sharp/etc.)
RUN apk add --no-cache python3 make g++ pkgconfig

# Instala deps SIN scripts (para que no corra postinstall)
COPY package*.json ./
RUN npm ci --ignore-scripts

# Ahora sí, copia el código (ya incluye prisma/schema.prisma)
COPY . .

# Genera Prisma Client cuando el schema ya existe
RUN npx prisma generate
# Si usas TS:
# RUN npm run build

# ===== 2) Runtime =====
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=8080

# OpenSSL necesario para Prisma en runtime
RUN apk add --no-cache openssl

# Instala solo prod SIN scripts
COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts

# Trae el cliente generado y el esquema desde el builder
COPY --from=builder /app/node_modules/.prisma /app/node_modules/.prisma
COPY --from=builder /app/node_modules/@prisma /app/node_modules/@prisma
COPY --from=builder /app/prisma /app/prisma

# Código de la app (si usas TS, copia /dist)
COPY --from=builder /app ./

EXPOSE 8080
CMD ["node","index.js"]
# Si compilas TS:
# CMD ["node","dist/index.js"]
