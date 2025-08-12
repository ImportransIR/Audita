# ===== Stage 1: Build =====
FROM node:20-alpine AS builder
WORKDIR /app

# Copiar package.json y package-lock.json primero (mejor cache)
COPY package*.json ./

# Instalar todas las dependencias (dev y prod) para build
RUN npm ci

# Copiar el resto del código
COPY . .

# Generar Prisma Client
RUN npx prisma generate

# Si usas TypeScript, descomenta:
# RUN npm run build

# ===== Stage 2: Runtime =====
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=8080

# Copiar solo package.json para instalar deps de producción
COPY package*.json ./

# Instalar solo dependencias de producción
RUN npm ci --omit=dev

# Copiar Prisma Client y esquema desde el builder
COPY --from=builder /app/node_modules/.prisma /app/node_modules/.prisma
COPY --from=builder /app/node_modules/@prisma /app/node_modules/@prisma
COPY --from=builder /app/prisma /app/prisma

# Copiar código de la app
COPY --from=builder /app ./

# Exponer el puerto
EXPOSE 8080

# Arrancar la app (ajusta si usas npm start)
CMD ["node", "index.js"]
