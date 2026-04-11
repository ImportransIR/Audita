import bcrypt from 'bcryptjs';
import { PrismaClient } from '../generated/prisma/index.js';

const prisma = new PrismaClient();
const SALT_ROUNDS = 10;

async function main() {
  // Roles base
  const roleNames = ['admin', 'evaluador', 'cliente', 'inactivo'];
  for (const nombre of roleNames) {
    await prisma.rol.upsert({
      where: { nombre },
      update: {},
      create: { nombre },
    });
  }

  const roles = await prisma.rol.findMany();
  const roleMap = Object.fromEntries(roles.map((r) => [r.nombre.toLowerCase(), r.id]));

  // Usuarios de desarrollo (solo local)
  // TODO: revisar rename manual de LEX a Audita
  const devUsers = [
    { nombre: 'Admin Audita', email: 'admin@audita.local', password: 'Admin123*', rol: 'admin' },
    { nombre: 'Evaluador Audita', email: 'evaluador@audita.local', password: 'Eval123*', rol: 'evaluador' },
    { nombre: 'Cliente Audita', email: 'cliente@audita.local', password: 'Cliente123*', rol: 'cliente' },
  ];

  for (const u of devUsers) {
    const passwordHash = await bcrypt.hash(u.password, SALT_ROUNDS);
    await prisma.usuario.upsert({
      where: { email: u.email },
      update: {
        nombre: u.nombre,
        rolId: roleMap[u.rol],
        passwordHash,
      },
      create: {
        nombre: u.nombre,
        email: u.email,
        passwordHash,
        rolId: roleMap[u.rol],
      },
    });
  }

  // Tipos de requisito
  await prisma.tipoRequisito.createMany({
    data: [
      { nombre: 'Resolución', descripcion: 'Requisitos establecidos por resoluciones' },
      { nombre: 'ISO', descripcion: 'Normas ISO de cumplimiento' },
    ],
    skipDuplicates: true,
  });

  // Normas
  await prisma.norma.createMany({
    data: [
      {
        codigo: '40234',
        titulo: 'Resolución 40234 de seguridad física',
        descripcion: 'Normas específicas sobre seguridad física en el transporte',
        tipoId: 1,
        fechaPublicacion: new Date('2024-01-01'),
        urlOficial: 'https://normas.gov/40234',
      },
      {
        codigo: '40306',
        titulo: 'Resolución 40306 de protección radiológica',
        descripcion: 'Checklist y criterios normativos en protección radiológica',
        tipoId: 1,
        fechaPublicacion: new Date('2024-02-15'),
        urlOficial: 'https://normas.gov/40306',
      },
    ],
    skipDuplicates: true,
  });

  console.log('Datos iniciales y usuarios dev insertados ✅');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
