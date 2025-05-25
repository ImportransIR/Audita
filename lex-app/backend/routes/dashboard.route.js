import express from "express";
import { PrismaClient } from "@prisma/client";

const router = express.Router();
const prisma = new PrismaClient();

// --- FILTROS DINÁMICOS ---
router.get("/filtros", async (req, res) => {
  try {
    const clientes = await prisma.cliente.findMany({ select: { id: true, nombre: true } });
    const normas = await prisma.norma.findMany({ select: { id: true, titulo: true } });
    const evaluadores = await prisma.usuario.findMany({
      where: { rol: { nombre: 'Evaluador' } }, // Ajusta según tu BD
      select: { id: true, nombre: true }
    });
    const lugaresUnicos = await prisma.evaluacion.findMany({ select: { lugar: true } });
    const lugares = [...new Set(lugaresUnicos.map(e => e.lugar))].filter(Boolean);

    res.json({ clientes, normas, evaluadores, lugares });
  } catch (error) {
    res.status(500).json({ error: "Error al obtener filtros" });
  }
});

// --- KPI's Y DONUT DINÁMICOS ---
router.get("/estadisticas", async (req, res) => {
  try {
    const { clienteId, normaId, evaluadorId, lugar } = req.query;
    const ESTADO_SIN_INICIAR = "Sin Iniciar";
    const ESTADO_EN_PROCESO = "En Proceso";
    const ESTADO_CUMPLIDO = "Cumplido";

    const evaluacion = await prisma.evaluacion.findFirst({
      where: {
        clienteId: parseInt(clienteId),
        normaId: parseInt(normaId),
        evaluadorId: parseInt(evaluadorId),
        lugar: lugar || undefined,
      },
      include: {
        RequisitoCliente: {
          include: { estado: true }
        }
      }
    });

    if (!evaluacion) return res.json({
      totalArticulos: 0,
      sinIniciar: 0,
      enProceso: 0,
      cumplido: 0,
      revisados: 0,
      cumplidos: 0
    });

    const articulos = evaluacion.RequisitoCliente || [];
    const totalArticulos = articulos.length;
    const sinIniciar = articulos.filter(a => a.estado?.nombre === ESTADO_SIN_INICIAR).length;
    const enProceso = articulos.filter(a => a.estado?.nombre === ESTADO_EN_PROCESO).length;
    const cumplido = articulos.filter(a => a.estado?.nombre === ESTADO_CUMPLIDO).length;

    // Revisión: en proceso o cumplido
    const revisados = enProceso + cumplido;

    res.json({
      totalArticulos,
      sinIniciar,
      enProceso,
      cumplido,
      revisados,
      cumplidos: cumplido // para el gráfico
    });
  } catch (error) {
    console.error("Error en /api/dashboard/estadisticas:", error);
    res.status(500).json({ error: "Error al obtener estadísticas" });
  }
});

export default router;
