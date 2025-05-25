import express from 'express';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

router.get('/kpi/:evaluacionId', async (req, res) => {
  const { evaluacionId } = req.params;
  try {
    const requisitos = await prisma.requisitoCliente.findMany({
      where: { evaluacionId: parseInt(evaluacionId) },
      select: { cumplimiento: true }
    });

    const total = requisitos.length;
    const revisados = requisitos.filter(r => r.cumplimiento !== null).length;
    const cumplidos = requisitos.filter(r => r.cumplimiento === true).length;

    const porcentajeRevisado = total > 0 ? Math.round((revisados / total) * 100) : 0;
    const porcentajeCumplido = total > 0 ? Math.round((cumplidos / total) * 100) : 0;

    res.json({
      totalArticulos: total,
      porcentajeRevisado,
      porcentajeCumplido
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al calcular KPI' });
  }
});

export default router;
