import express from "express";
import { PrismaClient } from "@prisma/client";

const router = express.Router();
const prisma = new PrismaClient();

router.get("/:id/articulos", async (req, res) => {
  const evaluacionId = Number(req.params.id);

  // Busca la evaluación y la norma asociada
  const evaluacion = await prisma.evaluacion.findUnique({
    where: { id: evaluacionId },
    include: { norma: true },
  });
  if (!evaluacion)
    return res.status(404).json({ error: "Evaluación no encontrada" });

  // Artículos de la norma
  const articulos = await prisma.articulo.findMany({
    where: { normaId: evaluacion.normaId },
    orderBy: { id: "asc" },
  });

  // Avances por artículo en la evaluación
  const avances = await prisma.evaluacionArticulo.findMany({
    where: { evaluacionid: evaluacionId },
  });

  // Respuesta con todos los campos necesarios
  const respuesta = articulos.map((a) => {
    const avance = avances.find((ea) => ea.articuloid === a.id) || {};
    return {
      id: a.id,
      numero: a.numero,
      titulo: a.titulo,
      texto: a.texto,
      modoVerificacion: a.modo_verificacion ?? "",
      contenido_entregable: a.contenido_entregable ?? "", // <--- NUEVO
      cumple: avance.cumple ?? null,
      documento: avance.evidencia ?? "",
      observaciones: avance.observaciones ?? "", // <--- si ya quieres enviar observaciones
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
        observaciones   
      },
    });
  } else {
    // Crea
    await prisma.evaluacionArticulo.create({
      data: {
        evaluacionid,
        articuloid,
        cumple,
        evidencia: documento,
        observaciones  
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
        orderBy: { id: "asc" }
      });
      return res.json({ articuloId: primero?.id });
    }

    const siguientePendiente = articulosEvaluacion.find((a) => a.cumple === null);
    const articuloId = siguientePendiente
      ? siguientePendiente.articuloid
      : articulosEvaluacion[0].articuloid;

    res.json({ articuloId });
  } catch (error) {
    console.error("Error en /:id/progreso:", error);
    res.status(500).json({ error: "Error al obtener progreso de evaluación" });
  }
});



export default router;
