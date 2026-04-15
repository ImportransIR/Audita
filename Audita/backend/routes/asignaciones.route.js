import express from "express";
import { prisma } from "../prisma.js";
import nuevaAsignacionController from "../controllers/nuevaAsignacion.controller.js";

const router = express.Router();



router.post("/", nuevaAsignacionController.crearAsignacion);

router.get("/", async (req, res) => {
  try {
    const asignaciones = await prisma.evaluacion.findMany({
      include: {
        cliente: true,
        norma: {
          include: {
            tipo: true,
            articulos: true
          }
        },
        evaluador: true,
        EvaluacionArticulo: true, // Para saber el avance
      },
      orderBy: { creadoEn: 'desc' }
    });

    // Consulta los estados para usar los colores
    const estados = await prisma.estado.findMany();

    const data = asignaciones.map(evaluacion => {
      const totalArticulos = evaluacion.EvaluacionArticulo.length;
      const evaluados = evaluacion.EvaluacionArticulo.filter(
        (a) => a.cumple !== null || a.resultado3 !== null
      ).length;

      // Determina el estado
      let estadoNombre = "Sin iniciar";
      if (evaluados === 0) estadoNombre = "Sin iniciar";
      else if (evaluados < totalArticulos) estadoNombre = "En proceso";
      else if (evaluados === totalArticulos) estadoNombre = "Terminado";

      // Busca color desde la tabla estado
      const estadoObj = estados.find(e => e.nombre === estadoNombre);

      return {
        id: evaluacion.id,
        cliente: evaluacion.cliente?.nombre || "Sin cliente",
        norma: evaluacion.norma?.titulo || "Sin norma",
        tipoNorma: evaluacion.norma?.tipo?.nombre || "Sin tipo",
        evaluador: evaluacion.evaluador?.nombre || "Sin evaluador",
        estado: estadoNombre,
        color_hex: estadoObj?.color_hex || "#cccccc",
        fecha: evaluacion.creadoEn?.toISOString().split("T")[0] || "Sin fecha",
      };
    });

    res.json(data);
  } catch (error) {
    console.error("Error en /api/asignaciones:", error);
    res.status(500).json({ error: "Error al obtener asignaciones" });
  }
});

// /api/asignaciones/resumen
router.get("/resumen", async (req, res) => {
  try {
    // Agrupa por tipo de norma
    const asignaciones = await prisma.evaluacion.findMany({
      include: {
        norma: { include: { tipo: true } }
      }
    });

    const resumen = {};
    for (const a of asignaciones) {
      const tipo = a.norma?.tipo?.nombre || "Sin tipo";
      resumen[tipo] = (resumen[tipo] || 0) + 1;
    }

    const detalle = Object.entries(resumen).map(([nombre, cantidad]) => ({
      nombre,
      cantidad
    }));

    const total = asignaciones.length;

    res.json({ total, detalle });
  } catch (error) {
    console.error("Error en /api/asignaciones/resumen:", error);
    res.status(500).json({ error: "Error al obtener resumen de asignaciones" });
  }
});

export default router;
