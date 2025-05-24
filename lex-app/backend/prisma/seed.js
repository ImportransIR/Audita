// prisma/seed.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Insertar roles
  await prisma.rol.createMany({
    data: [
      { nombre: 'admin' },
      { nombre: 'evaluador' },
      { nombre: 'cliente' }
    ]
  });

  // Insertar usuario
  await prisma.usuario.create({
    data: {
      nombre: 'Laura Riaño',
      email: 'laura@example.com',
      passwordHash: '123456',  // Reemplaza con hash real en producción
      rol: { connect: { nombre: 'admin' } }
    }
  });

  // Insertar un cliente
  await prisma.cliente.create({
    data: {
      nombre: 'ImportTrans Radiactiva S.A.S',
      nit: '900123456-7',
      direccion: 'Bogotá',
      contactoNombre: 'Juan Pérez',
      contactoEmail: 'contacto@empresa.com',
      contactoTel: '3012345678'
    }
  });

  // Insertar tipo de requisito
  await prisma.tipoRequisito.create({
    data: {
      nombre: 'Seguridad Física',
      descripcion: 'Requisitos para la seguridad física del transporte.'
    }
  });

  // Insertar norma
  await prisma.norma.create({
    data: {
      codigo: 'RES-001',
      titulo: 'Resolución de Seguridad',
      tipo: { connect: { nombre: 'Seguridad Física' } },
      descripcion: 'Norma para control de materiales radiactivos.',
      fechaPublicacion: new Date('2024-01-01')
    }
  });

  // Insertar artículo
  await prisma.articulo.create({
    data: {
      numero: '4',
      titulo: 'Artículo 4. Seguridad física',
      texto: 'Se deben adoptar medidas para garantizar la seguridad física durante el transporte.',
      norma: { connect: { codigo: 'RES-001' } }
    }
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
