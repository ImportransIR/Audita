# ===== 1) Build =====
FROM node:22-alpine AS builder
WORKDIR /app
ENV PUPPETEER_SKIP_DOWNLOAD=true

RUN apk add --no-cache python3 make g++ pkgconfig
COPY package*.json ./
RUN npm ci --ignore-scripts
COPY . .
RUN npx prisma generate
# RUN npm run build   # si usas TS

# ===== 2) Runtime =====
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=8080
ENV PUPPETEER_SKIP_DOWNLOAD=true
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium-browser

# Prisma + Chromium y fuentes
RUN apk add --no-cache \
  openssl \
  chromium \
  nss \
  freetype \
  harfbuzz \
  ca-certificates \
  ttf-freefont

COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts

COPY --from=builder /app/node_modules/.prisma /app/node_modules/.prisma
COPY --from=builder /app/node_modules/@prisma /app/node_modules/@prisma
COPY --from=builder /app/prisma /app/prisma
COPY --from=builder /app ./

EXPOSE 8080
CMD ["node","index.js"]
