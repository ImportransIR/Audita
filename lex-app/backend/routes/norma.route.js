import express from 'express';
import { crearNorma, obtenerNormaPorId, editarNorma } from '../controllers/normas.controller.js';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
const router = express.Router();

router.get('/tipos', async (req, res) => {
  try {
    const tipos = await prisma.tipoRequisito.findMany();
    res.json(tipos);
  } catch (error) {
    res.status(500).json({ error: 'Error obteniendo tipos de norma' });
  }
});

router.post('/', crearNorma);
router.get('/:id', obtenerNormaPorId);
router.put('/:id', editarNorma);

export default router;
