import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function crearNorma(req, res) {
  try {
    const { codigo, titulo, tipoId, descripcion, articulos } = req.body;
    const norma = await prisma.norma.create({
      data: {
        codigo,
        titulo,
        tipoId,
        descripcion,
        articulos: {
          create: articulos
        }
      },
      include: { articulos: true }
    });
    res.json(norma);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error creando la norma' });
  }
}

export async function obtenerNormaPorId(req, res) {
  try {
    const { id } = req.params;
    const norma = await prisma.norma.findUnique({
      where: { id: Number(id) },
      include: { articulos: true }
    });
    if (!norma) return res.status(404).json({ error: 'No encontrada' });
    res.json(norma);
  } catch (error) {
    res.status(500).json({ error: 'Error' });
  }
}

export async function editarNorma(req, res) {
  try {
    const { id } = req.params;
    const { codigo, titulo, tipoId, descripcion, articulos } = req.body;
    await prisma.articulo.deleteMany({ where: { normaId: Number(id) } });
    const norma = await prisma.norma.update({
      where: { id: Number(id) },
      data: {
        codigo, titulo, tipoId, descripcion,
        articulos: { create: articulos }
      },
      include: { articulos: true }
    });
    res.json(norma);
  } catch (error) {
    res.status(500).json({ error: 'Error al editar' });
  }
}

export async function obtenerTiposNorma(req, res) {
  try {
    const tipos = await prisma.tipoRequisito.findMany({
      select: { id: true, nombre: true }
    });
    res.json(tipos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los tipos de norma' });
  }
}