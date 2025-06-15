import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";
import asignacionesRoutes from "../backend/routes/asignaciones.route.js"; // asegúrate que la ruta sea correcta

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("¡Backend funcionando correctamente desde Railway!");
});

app.get("/healthz", (req, res) => {
  res.send("OK");
});

// Prisma
const prisma = new PrismaClient();

app.get("/test-db", async (req, res) => {
  try {
    const cliente = await prisma.cliente.findFirst();
    if (cliente) {
      res.json({ ok: true, cliente });
    } else {
      res.json({ ok: true, message: "No hay clientes en la base de datos." });
    }
  } catch (error) {
    console.error("Error al conectar con la DB:", error);
    res.status(500).json({ ok: false, error: "Fallo al consultar la base de datos." });
  }
});

// Rutas
app.use("/api/asignaciones", asignacionesRoutes);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});

import dashboardRoutes from './routes/dashboard.route.js';
app.use('/api/dashboard', dashboardRoutes);


import evaluacionRoutes from './routes/evaluacion.route.js';
app.use('/api/evaluacion', evaluacionRoutes);

import requisitosRoutes from './routes/requisitos.route.js';
app.use('/api/requisitos', requisitosRoutes);

import normaRoutes from './routes/norma.route.js';
app.use('/api/normas', normaRoutes);

