import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function crearNorma(req, res) {
  try {
    const { codigo, titulo, tipoId, descripcion, articulos } = req.body;
    const articulosFix = (articulos || []).map(a => ({
      titulo: a.titulo,
      texto: a.texto || a.descripcion || '',
      modo_verificacion: a.modo_verificacion || a.entregable || '',
      contenido_entregable: a.contenido_entregable || ''
    }));
    const norma = await prisma.norma.create({
      data: {
        codigo,
        titulo,
        tipoId,
        descripcion,
        articulos: {
          create: articulosFix
        }
      },
      include: { articulos: true }
    });
    res.json(norma);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error creando la norma', detalle: error.message });
  }
}
export async function editarNorma(req, res) {
  try {
    const { id } = req.params;
    const { codigo, titulo, tipoId, descripcion, articulos } = req.body;
    // Arregla campos para Prisma
    const articulosFix = (articulos || []).map(a => ({
      titulo: a.titulo,
      texto: a.texto || a.descripcion || '',
      modo_verificacion: a.modo_verificacion || a.entregable || '',
      contenido_entregable: a.contenido_entregable || ''
    }));
    // Primero elimina artículos asociados a la norma
    await prisma.evaluacionArticulo.deleteMany({
      where: { articuloid: { in: (await prisma.articulo.findMany({ where: { normaId: Number(id) }, select: { id: true } })).map(x => x.id) } }
    }); // Elimina evaluaciones que dependan de los artículos de esta norma (si aplica en tu modelo)
    await prisma.articulo.deleteMany({ where: { normaId: Number(id) } });
    const norma = await prisma.norma.update({
      where: { id: Number(id) },
      data: {
        codigo, titulo, tipoId, descripcion,
        articulos: { create: articulosFix }
      },
      include: { articulos: true }
    });
    res.json(norma);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al editar', detalle: error.message });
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
