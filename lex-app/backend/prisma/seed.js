const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Roles
  const roles = await prisma.rol.createMany({
    data: [
      { nombre: 'admin'},
      { nombre: 'evaluador' },
      { nombre: 'cliente' },
    ],
    skipDuplicates: true,
  });

  // Usuarios
  await prisma.usuario.createMany({
    data: [
      { nombre: 'Admin 1', email: 'admin1@mail.com', passwordHash: '123', rolId: 1 },
      { nombre: 'Evaluador 1', email: 'eval1@mail.com', passwordHash: '123', rolId: 2 },
      { nombre: 'Cliente 1', email: 'cliente1@mail.com', passwordHash: '123', rolId: 3 },
    ],
    skipDuplicates: true,
  });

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

  console.log('Datos iniciales insertados ✅');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
