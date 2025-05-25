import express from "express";
import { PrismaClient } from "@prisma/client";

const router = express.Router();
const prisma = new PrismaClient();

router.get("/", async (req, res) => {
  try {
    const asignaciones = await prisma.evaluacion.findMany({
      include: {
        cliente: true,
        norma: { include: { tipo: true } },
        evaluador: true,
      },
    });

    const data = asignaciones.map((evaluacion) => ({
      id: evaluacion.id,
      cliente: evaluacion.cliente?.nombre || "Sin cliente",
      norma: evaluacion.norma?.titulo || "Sin norma",
      tipoNorma: evaluacion.norma?.tipo?.nombre || "Sin tipo",
      evaluador: evaluacion.evaluador?.nombre || "Sin evaluador",
      estado: "Pendiente",
      fecha: evaluacion.creadoEn?.toISOString().split("T")[0] || "Sin fecha",
    }));

    res.json(data);
  } catch (error) {
    console.error("Error en /api/asignaciones:", error);
    res.status(500).json({ error: "Error al obtener asignaciones" });
  }
});

router.get("/resumen", async (req, res) => {
  try {
    const total = await prisma.evaluacion.count();
    const agrupado = await prisma.evaluacion.findMany({
      include: { norma: { include: { tipo: true } } },
    });

    const resumen = agrupado.reduce((acc, item) => {
      const tipo = item.norma?.tipo?.nombre || "Sin tipo";
      acc[tipo] = (acc[tipo] || 0) + 1;
      return acc;
    }, {});

    const detalle = Object.entries(resumen).map(([nombre, cantidad]) => ({
      nombre,
      cantidad,
    }));

    res.json({ total, detalle });
  } catch (error) {
    console.error("Error en /api/asignaciones/resumen:", error);
    res.status(500).json({ error: "Error al obtener resumen de asignaciones" });
  }
});

export default router;
