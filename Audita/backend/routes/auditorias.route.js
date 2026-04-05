import express from "express";
import { prisma } from "../prisma.js";  

const router = express.Router();

router.get('/:id/resumen', async (req, res) => {
  const requisitoId = parseInt(req.params.id);

  try {
    const categorias = await prisma.categoria_auditoria.findMany({
      where: { requisito_id: requisitoId },
      include: { items: true }
    });

    const resumen = categorias.map(c => ({
      id: c.id,
      nombre: c.nombre,
      puntaje_posible: c.items.length,
      puntaje_obtenido: c.items.filter(i => i.cumplido).length
    }));

    const totalPosible   = resumen.reduce((s, c) => s + c.puntaje_posible, 0);
    const totalObtenido  = resumen.reduce((s, c) => s + c.puntaje_obtenido, 0);

    res.json({
      categorias: resumen,
      cumplimiento_general: totalPosible
        ? Math.round((totalObtenido / totalPosible) * 100)
        : 0
    });
  } catch (err) {
    console.error('Resumen auditoría ➜', err);
    res.status(500).json({ error: 'Error al obtener resumen de auditoría' });
  }
});

export default router;
