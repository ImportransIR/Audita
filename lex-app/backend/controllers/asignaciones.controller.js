// backend/controllers/asignaciones.controller.js
import prisma from "../prisma/client.js";

export const obtenerAsignaciones = async (req, res) => {
  try {
    const asignaciones = await prisma.evaluacion.findMany({
      include: {
        cliente: true,
        norma: true,
        evaluador: true,
      },
      orderBy: {
        creadoEn: "desc",
      },
    });

    const data = asignaciones.map((evaluacion) => ({
      id: evaluacion.id,
      cliente: evaluacion.cliente.nombre,
      norma: evaluacion.norma.titulo,
      evaluador: evaluacion.evaluador.nombre,
      fecha: evaluacion.creadoEn,
    }));

    res.json(data);
  } catch (error) {
    console.error("Error al obtener asignaciones:", error);
    res.status(500).json({ error: "Error al obtener asignaciones" });
  }
};
