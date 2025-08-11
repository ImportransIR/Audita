// backend/routes/dashboard.route.js
import express from "express";
import { prisma } from "../prisma.js";  // ✅ usa el singleton, nada de new PrismaClient aquí

const router = express.Router();
// Filtro de clientes
router.get("/filtros/clientes", async (req, res) => {
  const clientes = await prisma.cliente.findMany({ select: { id: true, nombre: true } });
  res.json(clientes);
});

// Filtro de normas
router.get("/filtros/normas", async (req, res) => {
  const { clienteId } = req.query;
  if (!clienteId) {
    const normas = await prisma.norma.findMany({
      select: { id: true, titulo: true }
    });
    return res.json(normas);
  }
  const normas = await prisma.norma.findMany({
    where: {
      evaluaciones: {
        some: { clienteId: Number(clienteId) }
      }
    },
    select: { id: true, titulo: true }
  });
  res.json(normas);
});

// Filtro de evaluadores
router.get("/filtros/evaluadores", async (req, res) => {
  const { clienteId, normaId } = req.query;
  if (!clienteId || !normaId) return res.json([]);
  const evaluadores = await prisma.usuario.findMany({
    where: {
      rol: { nombre: { contains: "evaluador", mode: "insensitive" } },
      evaluaciones: {
        some: {
          clienteId: Number(clienteId),
          normaId: Number(normaId)
        }
      }
    },
    select: { id: true, nombre: true }
  });
  res.json(evaluadores);
});

// Artículos por norma
router.get("/articulos", async (req, res) => {
  const { normaId } = req.query;
  if (!normaId) return res.json([]);
  const articulos = await prisma.articulo.findMany({ where: { normaId: Number(normaId) } });
  res.json(articulos);
});

// Ruta de estadísticas para dashboard (KPI y donut)
router.get("/estadisticas", async (req, res) => {
  const { clienteId, normaId, evaluadorId } = req.query;

  // Si falta normaId, devolver todo en 0
  if (!normaId) {
    return res.json({
      totalArticulos: 0,
      revisados: 0,
      cumplidos: 0,
      noCumplidos: 0,
    });
  }

  // Total de artículos de la norma
  const articulosNorma = await prisma.articulo.findMany({
    where: { normaId: Number(normaId) }
  });
  const totalArticulos = articulosNorma.length;

  // Si falta filtro de cliente o evaluador, devolver solo total de artículos
  if (!clienteId || !evaluadorId) {
    return res.json({
      totalArticulos,
      revisados: 0,
      cumplidos: 0,
      noCumplidos: 0,
    });
  }

  // Busca la evaluación concreta (SIN lugar)
  const evaluacion = await prisma.evaluacion.findFirst({
    where: {
      clienteId: Number(clienteId),
      normaId: Number(normaId),
      evaluadorId: Number(evaluadorId)
    }
  });

  if (!evaluacion) {
    return res.json({
      totalArticulos,
      revisados: 0,
      cumplidos: 0,
      noCumplidos: 0,
    });
  }

  // Artículos evaluados en esa evaluación
  const articulosEval = await prisma.evaluacionArticulo.findMany({
    where: { evaluacionid: evaluacion.id },
    select: { cumple: true }
  });

  const revisados = articulosEval.length;
  const cumplidos = articulosEval.filter(a => a.cumple === true).length;
  const noCumplidos = articulosEval.filter(a => a.cumple === false).length;

  res.json({
    totalArticulos,
    revisados,
    cumplidos,
    noCumplidos,
  });
});

// Prueba modelos disponibles en prisma (test)
router.get("/test-prisma", (req, res) => {
  try {
    res.json(Object.keys(prisma));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
