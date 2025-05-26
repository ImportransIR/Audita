import express from "express";
import { PrismaClient } from "@prisma/client";

const router = express.Router();
const prisma = new PrismaClient();

// --- Obtener artículos de la evaluación y su avance ---
router.get("/:id/articulos", async (req, res) => {
  const evaluacionId = Number(req.params.id);

  // 1. Trae todos los artículos de la norma asociada a la evaluación
  const evaluacion = await prisma.evaluacion.findUnique({
    where: { id: evaluacionId },
    include: { norma: true },
  });
  if (!evaluacion)
    return res.status(404).json({ error: "Evaluación no encontrada" });

  // 2. Artículos de la norma
  const articulos = await prisma.articulo.findMany({
    where: { normaId: evaluacion.normaId },
    orderBy: { id: "asc" },
  });

  // 3. Busca si ya hay avances guardados para cada artículo
  const avances = await prisma.evaluacionArticulo.findMany({
    where: { evaluacionid: evaluacionId },
  });

  // 4. Une info
  const respuesta = articulos.map((a) => {
    const avance = avances.find((ea) => ea.articuloid === a.id) || {};
    return {
      id: a.id,
      numero: a.numero,
      titulo: a.titulo,
      texto: a.texto,
      modoVerificacion: a.modo_verificacion ?? "",
      cumple: avance.cumple ?? null,
      documento: avance.evidencia ?? "",
    };
  });

  res.json(respuesta);
});

// --- Guardar avance en un artículo específico ---
router.post("/:evalId/articulo/:articuloId/guardar", async (req, res) => {
  const evaluacionid = Number(req.params.evalId);
  const articuloid = Number(req.params.articuloId);
  const { cumple, documento } = req.body;

  // Busca si ya existe
  const existente = await prisma.evaluacionArticulo.findFirst({
    where: { evaluacionid, articuloid },
  });

  if (existente) {
    // Actualiza
    await prisma.evaluacionArticulo.update({
      where: { id: existente.id },
      data: {
        cumple,
        evidencia: documento,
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
      },
    });
  }
  res.json({ ok: true });
});

export default router;
