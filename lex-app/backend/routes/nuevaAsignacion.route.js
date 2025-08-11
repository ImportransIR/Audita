import express from "express";
import { prisma } from "../prisma.js";  


// routes/nuevaAsignacion.route.js
const express = require('express');
const router = express.Router();
const nuevaAsignacionController = require('../controllers/nuevaAsignacion.controller');

// Ruta para crear una nueva asignación
router.post('/', nuevaAsignacionController.crearAsignacion);

module.exports = router;
