// routes/evaluacion.route.js
import express from "express";
import { PrismaClient } from "@prisma/client";

const router = express.Router();
const prisma = new PrismaClient();

// Obtener KPIs y datos de gráficos de una evaluación específica
router.get("/dashboard/:id", async (req, res) => {
  const evaluacionId = parseInt(req.params.id);

  try {
    const requisitos = await prisma.requisitoCliente.findMany({
      where: { evaluacionId },
      include: { estado: true }
    });

    const total = requisitos.length;

    const estadoCount = {
      sin_iniciar: requisitos.filter(r => r.estado?.nombre === "Sin iniciar").length,
      en_proceso: requisitos.filter(r => r.estado?.nombre === "En proceso").length,
      cumplido: requisitos.filter(r => r.estado?.nombre === "Cumplido").length,
    };

    res.json({
      total,
      estadoCount,
      donut: {
        revisados: estadoCount.en_proceso + estadoCount.cumplido,
        cumplidos: estadoCount.cumplido
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "No se pudo cargar la evaluación" });
  }
});

export default router;
