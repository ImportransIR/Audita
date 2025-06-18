import express from "express";
import { PrismaClient } from "@prisma/client";

const router = express.Router();
const prisma = new PrismaClient();

router.get("/:id/articulos", async (req, res) => {
  const evaluacionId = Number(req.params.id);

  const evaluacion = await prisma.evaluacion.findUnique({
    where: { id: evaluacionId },
    include: { norma: true },
  });
  if (!evaluacion)
    return res.status(404).json({ error: "Evaluación no encontrada" });

  const articulos = await prisma.articulo.findMany({
    where: { normaId: evaluacion.normaId },
    orderBy: { id: "asc" },
  });

  const avances = await prisma.evaluacionArticulo.findMany({
    where: { evaluacionid: evaluacionId },
  });

  const respuesta = articulos.map((a) => {
    const avance = avances.find((ea) => ea.articuloid === a.id) || {};
    return {
      id: a.id,
      numero: a.numero,
      titulo: a.titulo,
      texto: a.texto,
      modoVerificacion: a.modo_verificacion ?? "",
      contenidoEntregable: a.contenido_entregable ?? "",

      cumple: avance.cumple ?? null,
      documento: avance.evidencia ?? "",
      observaciones: avance.observaciones ?? "",
    };
  });

  res.json(respuesta);
});

router.post("/:evalId/articulo/:articuloId/guardar", async (req, res) => {
  const evaluacionid = Number(req.params.evalId);
  const articuloid = Number(req.params.articuloId);
  const { cumple, documento, observaciones } = req.body;

  const existente = await prisma.evaluacionArticulo.findFirst({
    where: { evaluacionid, articuloid },
  });

  if (existente) {
    await prisma.evaluacionArticulo.update({
      where: { id: existente.id },
      data: {
        cumple,
        evidencia: documento,
        observaciones,
        estadoid: 3, // ← se marca como completado
      },
    });
  } else {
    await prisma.evaluacionArticulo.create({
      data: {
        evaluacionid,
        articuloid,
        cumple,
        evidencia: documento,
        observaciones,
        estadoid: 3, // ← nuevo registro con estado finalizado
      },
    });
  }

  res.json({ ok: true });
});

router.get("/:id/progreso", async (req, res) => {
  const evaluacionId = Number(req.params.id);

  try {
    const evaluacion = await prisma.evaluacion.findUnique({
      where: { id: evaluacionId },
    });

    if (!evaluacion) {
      return res.status(404).json({ error: "Evaluación no encontrada" });
    }

    const articulosEvaluacion = await prisma.evaluacionArticulo.findMany({
      where: { evaluacionid: evaluacionId },
      orderBy: { articuloid: "asc" },
    });

    if (articulosEvaluacion.length === 0) {
      const primero = await prisma.articulo.findFirst({
        where: { normaId: evaluacion.normaId },
        orderBy: { id: "asc" },
      });
      return res.json({ articuloId: primero?.id });
    }

    const siguientePendiente = articulosEvaluacion.find(
      (a) => a.cumple === null
    );
    const articuloId = siguientePendiente
      ? siguientePendiente.articuloid
      : articulosEvaluacion[0].articuloid;

    res.json({ articuloId });
  } catch (error) {
    console.error("Error en /:id/progreso:", error);
    res.status(500).json({ error: "Error al obtener progreso de evaluación" });
  }
});

// ✅ Ruta para saber si una evaluación está finalizada
router.get("/:id/finalizada", async (req, res) => {
  const evaluacionId = Number(req.params.id);

  const articulos = await prisma.evaluacionArticulo.findMany({
    where: { evaluacionid: evaluacionId },
    select: { estadoid: true },
  });

  if (articulos.length === 0) {
    return res.json({ finalizada: false });
  }

  const todosFinalizados = articulos.every((a) => a.estadoid === 3);
  res.json({ finalizada: todosFinalizados });
});

// ✅ Ruta general de evaluación
router.get("/:id", async (req, res) => {
  const evaluacionId = Number(req.params.id);

  try {
    const evaluacion = await prisma.evaluacion.findUnique({
      where: { id: evaluacionId },
      include: {
        norma: true,
        cliente: true, // ← opcional
      },
    });

    if (!evaluacion) {
      return res.status(404).json({ error: "Evaluación no encontrada" });
    }

    res.json(evaluacion);
  } catch (error) {
    console.error("Error al obtener evaluación:", error);
    res.status(500).json({ error: "Error interno al buscar evaluación" });
  }
});

export default router;
