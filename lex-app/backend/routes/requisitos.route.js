import express from 'express';
import { prisma } from '../prisma.js'; 
import { obtenerRequisitos, obtenerResumenRequisitos } from '../controllers/requisitos.controller.js';

const router = express.Router();

router.get('/', obtenerRequisitos);
router.get('/resumen', obtenerResumenRequisitos);

export default router;
