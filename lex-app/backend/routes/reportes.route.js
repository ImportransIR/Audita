import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

router.get("/", async (req, res) => {
  try {
    const evaluaciones = await prisma.evaluacion.findMany({
      include: {
        cliente: { select: { nombre: true } },
        norma: { select: { titulo: true } },
        EvaluacionArticulo: { select: { estadoid: true } },
      },
      orderBy: {
        creadoEn: "desc",
      },
    });

    // Evaluaciones donde todos los artículos tienen estadoid = 3 (finalizado)
    const reportes = evaluaciones
      .filter(ev =>
        ev.EvaluacionArticulo.length > 0 &&
        ev.EvaluacionArticulo.every(art => art.estadoid === 3)
      )
      .map(ev => ({
        id: ev.id,
        cliente: ev.cliente,
        requisito: { nombre: ev.norma.titulo },
        fecha: ev.creadoEn,
        documentoUrl: `/api/reportes/${ev.id}/descargar`,
      }));

    res.json(reportes);
  } catch (error) {
    console.error("Error al obtener reportes:", error.message);
    res.status(500).json({ error: "Error al obtener reportes" });
  }
});

export default router;
