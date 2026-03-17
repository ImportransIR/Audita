import { PrismaClient } from './generated/prisma/index.js';

const prisma = new PrismaClient();

console.log('✅ Prisma cargó bien');
await prisma.$disconnect();