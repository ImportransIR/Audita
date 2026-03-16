import express from "express";
import nuevaAsignacionController from '../controllers/nuevaAsignacion.controller.js';

const router = express.Router();

// Ruta para crear una nueva asignación
router.post('/', nuevaAsignacionController.crearAsignacion);

export default router;
