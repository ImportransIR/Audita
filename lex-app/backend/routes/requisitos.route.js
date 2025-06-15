import express from 'express';
import { obtenerRequisitos, obtenerResumenRequisitos } from '../controllers/requisitos.controller.js';

const router = express.Router();

router.get('/', obtenerRequisitos);
router.get('/resumen', obtenerResumenRequisitos);

export default router;
