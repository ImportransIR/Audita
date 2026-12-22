import express from "express";
import { prisma } from "../prisma.js";
import nuevaAsignacionController from "../controllers/nuevaAsignacion.controller.js";

const router = express.Router();



router.post("/", nuevaAsignacionController.crearAsignacion);

router.get("/", async (req, res) => {
  try {
    // Solo lo que muestra la lista. Antes se traían los criterios completos de cada
    // requisito y las respuestas con sus imágenes, y la lista tardaba más de un minuto.
    const [asignaciones, totales, respondidos, estados] = await Promise.all([
      prisma.evaluacion.findMany({
        select: {
          id: true,
          creadoEn: true,
          cliente: { select: { nombre: true } },
          norma: { select: { titulo: true, tipo: { select: { nombre: true } } } },
          evaluador: { select: { nombre: true } },
        },
        orderBy: { creadoEn: "desc" },
      }),
      // Avance: cuántos criterios tiene cada evaluación y cuántos están respondidos
      prisma.evaluacionArticulo.groupBy({ by: ["evaluacionid"], _count: { _all: true } }),
      prisma.evaluacionArticulo.groupBy({
        by: ["evaluacionid"],
        where: { OR: [{ cumple: { not: null } }, { resultado3: { not: null } }] },
        _count: { _all: true },
      }),
      // Los estados, para usar sus colores
      prisma.estado.findMany(),
    ]);
    const totalPor = new Map(totales.map((t) => [t.evaluacionid, t._count._all]));
    const respondidosPor = new Map(respondidos.map((t) => [t.evaluacionid, t._count._all]));

    const data = asignaciones.map(evaluacion => {
      const totalArticulos = totalPor.get(evaluacion.id) || 0;
      const evaluados = respondidosPor.get(evaluacion.id) || 0;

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
