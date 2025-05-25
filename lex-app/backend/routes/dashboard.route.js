import express from "express";
import { PrismaClient } from "@prisma/client";

const router = express.Router();
const prisma = new PrismaClient();

// /api/dashboard/filtros/clientes
router.get("/filtros/clientes", async (req, res) => {
  const clientes = await prisma.cliente.findMany({ select: { id: true, nombre: true } });
  res.json(clientes);
});

// /api/dashboard/filtros/normas
router.get("/filtros/normas", async (req, res) => {
  const { clienteId } = req.query;
  if (!clienteId) {
    // Si no se selecciona cliente, devuelve todas las normas
    const normas = await prisma.norma.findMany({
      select: { id: true, titulo: true }
    });
    return res.json(normas);
  }
  const normas = await prisma.norma.findMany({
    where: { evaluaciones: { some: { clienteid: Number(clienteId) } } },  // <--- CORREGIDO
    select: { id: true, titulo: true }
  });
  res.json(normas);
});

// /api/dashboard/filtros/evaluadores
router.get("/filtros/evaluadores", async (req, res) => {
  const { clienteId, normaId } = req.query;
  if (!clienteId || !normaId) return res.json([]);
  const evaluadores = await prisma.usuario.findMany({
    where: {
      rol: { nombre: { contains: "evaluador", mode: "insensitive" } },
      evaluaciones: { some: { clienteid: Number(clienteId), normaid: Number(normaId) } } // <--- CORREGIDO
    },
    select: { id: true, nombre: true }
  });
  res.json(evaluadores);
});

// /api/dashboard/filtros/lugares
router.get("/filtros/lugares", async (req, res) => {
  const { clienteId, normaId, evaluadorId } = req.query;
  if (!clienteId || !normaId || !evaluadorId) return res.json([]);
  const lugaresUnicos = await prisma.evaluacion.findMany({
    where: {
      clienteid: Number(clienteId),   // <--- CORREGIDO
      normaid: Number(normaId),       // <--- CORREGIDO
      evaluadorid: Number(evaluadorId) // <--- CORREGIDO
    },
    select: { lugar: true }
  });
  const lugares = [...new Set(lugaresUnicos.map(e => e.lugar))].filter(Boolean);
  res.json(lugares);
});

// /api/dashboard/articulos
router.get("/articulos", async (req, res) => {
  const { normaId } = req.query;
  if (!normaId) return res.json([]);
  const articulos = await prisma.articulo.findMany({ where: { normaid: Number(normaId) } }); // <--- CORREGIDO
  res.json(articulos);
});

// /api/dashboard/estadisticas
router.get("/estadisticas", async (req, res) => {
  const { clienteId, normaId, evaluadorId, lugar } = req.query;

  // Si solo hay norma seleccionada, solo muestra total artículos de la norma
  if (normaId && !(clienteId && evaluadorId && lugar)) {
    const articulosNorma = await prisma.articulo.findMany({
      where: { normaid: Number(normaId) }  // <--- CORREGIDO
    });
    return res.json({
      totalArticulos: articulosNorma.length,
      sinIniciar: null,
      enProceso: null,
      cumplido: null,
      revisados: null,
      cumplidos: null
    });
  }

  // Si falta algún filtro, regresa todo vacío
  if (!clienteId || !normaId || !evaluadorId || !lugar) {
    return res.json({
      totalArticulos: 0,
      sinIniciar: null,
      enProceso: null,
      cumplido: null,
      revisados: null,
      cumplidos: null
    });
  }

  // Busca todos los artículos de la norma seleccionada
  const articulosNorma = await prisma.articulo.findMany({
    where: { normaid: Number(normaId) } // <--- CORREGIDO
  });
  const totalArticulosNorma = articulosNorma.length;

  // Busca la evaluación concreta (si existe)
  const evaluacion = await prisma.evaluacion.findFirst({
    where: {
      clienteid: Number(clienteId),    // <--- CORREGIDO
      normaid: Number(normaId),        // <--- CORREGIDO
      evaluadorid: Number(evaluadorId),// <--- CORREGIDO
      lugar: lugar
    }
  });

  // Si no hay evaluación, todos los artículos están “sin iniciar”
  if (!evaluacion) {
    return res.json({
      totalArticulos: totalArticulosNorma,
      sinIniciar: totalArticulosNorma,
      enProceso: 0,
      cumplido: 0,
      revisados: 0,
      cumplidos: 0
    });
  }

  // Trae artículos evaluados en esa evaluación
  const articulosEval = await prisma.evaluacionArticulo.findMany({
    where: { evaluacionid: evaluacion.id }, // <--- CORREGIDO
    include: { estado: true }
  });

  const sinIniciar = articulosEval.filter(a => a.estado?.nombre === "Sin Iniciar").length;
  const enProceso = articulosEval.filter(a => a.estado?.nombre === "En Proceso").length;
  const cumplido = articulosEval.filter(a => a.estado?.nombre === "Cumplido").length;
  const revisados = enProceso + cumplido;
  const cumplidos = articulosEval.filter(a => a.cumple === true).length;

  // Si faltan artículos por evaluar (no están en evaluacionArticulo)
  const faltan = totalArticulosNorma - articulosEval.length;

  res.json({
    totalArticulos: totalArticulosNorma,
    sinIniciar: sinIniciar + Math.max(faltan, 0),
    enProceso,
    cumplido,
    revisados,
    cumplidos
  });
});

export default router;
  