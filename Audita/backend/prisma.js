// backend/prisma.js
import { PrismaClient } from './generated/prisma/index.js';

const globalForPrisma = globalThis;

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ['warn', 'error'],
    // El Excel original de una auditoría cargada solo se lee cuando se pide explícitamente
    omit: { evaluacion: { archivoOrigen: true } },
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}
