// backend/routes/dashboard.route.js
import express from "express";
import { prisma } from "../prisma.js";  // ✅ usa el singleton, nada de new PrismaClient aquí
import { Prisma } from "../generated/prisma/index.js";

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
  const baseWhere = {
    rol: { nombre: { contains: "evaluador", mode: "insensitive" } },
  };

  if (!clienteId || !normaId) {
    const evaluadores = await prisma.usuario.findMany({
      where: baseWhere,
      select: { id: true, nombre: true },
    });
    return res.json(evaluadores);
  }

  const evaluadores = await prisma.usuario.findMany({
    where: {
      ...baseWhere,
      evaluaciones: {
        some: {
          clienteId: Number(clienteId),
          normaId: Number(normaId),
        },
      },
    },
    select: { id: true, nombre: true },
  });

  if (evaluadores.length > 0) {
    return res.json(evaluadores);
  }

  const fallback = await prisma.usuario.findMany({
    where: baseWhere,
    select: { id: true, nombre: true },
  });
  return res.json(fallback);
});

// Artículos por norma
router.get("/articulos", async (req, res) => {
  const { normaId } = req.query;
  if (!normaId) return res.json([]);
  const articulos = await prisma.articulo.findMany({ where: { normaId: Number(normaId), activo: true } });
  res.json(articulos);
});

// Ruta de estadísticas para dashboard (KPI y donut)
router.get("/estadisticas", async (req, res) => {
  try {
    const { clienteId, normaId, evaluadorId } = req.query;

    const evalWhere = {};
    if (clienteId) evalWhere.clienteId = Number(clienteId);
    if (normaId) evalWhere.normaId = Number(normaId);
    if (evaluadorId) evalWhere.evaluadorId = Number(evaluadorId);

    // La base cuenta las respuestas agrupadas por requisito y resultado: viajan unas pocas
    // filas en vez de todas las respuestas de todas las evaluaciones.
    const filtros = [Prisma.sql`ea.evaluacionid IS NOT NULL`];
    if (evalWhere.clienteId) filtros.push(Prisma.sql`e."clienteId" = ${evalWhere.clienteId}`);
    if (evalWhere.normaId) filtros.push(Prisma.sql`e."normaId" = ${evalWhere.normaId}`);
    if (evalWhere.evaluadorId) filtros.push(Prisma.sql`e."evaluadorId" = ${evalWhere.evaluadorId}`);
    const grupos = await prisma.$queryRaw`
      SELECT n.titulo AS norma, ea.cumple, ea.resultado3::text AS resultado3, count(*)::int AS n
      FROM "EvaluacionArticulo" ea
      LEFT JOIN "Evaluacion" e ON e.id = ea.evaluacionid
      LEFT JOIN "Articulo" a ON a.id = ea.articuloid
      LEFT JOIN "Norma" n ON n.id = a."normaId"
      WHERE ${Prisma.join(filtros, " AND ")}
      GROUP BY n.titulo, ea.cumple, ea.resultado3`;
    // Misma forma que antes (una entrada por respuesta), para no cambiar los cálculos de abajo
    const items = grupos.flatMap((g) =>
      Array.from({ length: g.n }, () => ({
        cumple: g.cumple,
        resultado3: g.resultado3,
        Articulo: g.norma == null ? null : { norma: { titulo: g.norma } },
      }))
    );

    // "No aplica" no cuenta para ningún indicador (ni como respondido ni como pendiente)
    const noAplica = items.filter((it) => it.resultado3 === "NO_APLICA").length;
    const totalRequisitos = items.length - noAplica;

    let cumple = 0;
    let parcial = 0;
    let noCumple = 0;
    let sinResponder = 0;

    for (const it of items) {
      if (it.resultado3 === "CUMPLE" || it.cumple === true) {
        cumple += 1;
      } else if (it.resultado3 === "PARCIAL") {
        parcial += 1;
      } else if (it.resultado3 === "NO_CUMPLE" || it.cumple === false) {
        noCumple += 1;
      } else if (it.resultado3 === "NO_APLICA") {
        // no cuenta
      } else {
        sinResponder += 1;
      }
    }

    const evaluados = Math.max(totalRequisitos - sinResponder, 0);
    const cumplimientoGlobal = evaluados ? Number(((cumple / evaluados) * 100).toFixed(1)) : 0;
    const cobertura = totalRequisitos ? Number(((evaluados / totalRequisitos) * 100).toFixed(1)) : 0;
    const riesgoNormativo = evaluados
      ? Number((((noCumple + parcial * 0.5) / evaluados) * 100).toFixed(1))
      : 0;
    const backlogCritico = noCumple;

    const porNormaMap = new Map();
    for (const it of items) {
      if (it.resultado3 === "NO_APLICA") continue;
      const nombreNorma = it.Articulo?.norma?.titulo || "Sin norma";
      if (!porNormaMap.has(nombreNorma)) {
        porNormaMap.set(nombreNorma, { nombre: nombreNorma, total: 0, cumple: 0 });
      }
      const row = porNormaMap.get(nombreNorma);
      row.total += 1;
      if (it.resultado3 === "CUMPLE" || it.cumple === true) row.cumple += 1;
    }

    const porNorma = Array.from(porNormaMap.values())
      .map((n) => ({
        nombre: n.nombre,
        cumplimiento: n.total ? Number(((n.cumple / n.total) * 100).toFixed(1)) : 0,
      }))
      .sort((a, b) => a.cumplimiento - b.cumplimiento)
      .slice(0, 8);

    res.json({
      kpis: {
        cumplimientoGlobal,
        cobertura,
        riesgoNormativo,
        backlogCritico,
      },
      conteos: {
        totalRequisitos,
        evaluados,
        cumple,
        parcial,
        noCumple,
        sinResponder,
        noAplica,
      },
      porNorma,
    });
  } catch (error) {
    console.error("GET /api/dashboard/estadisticas", error);
    res.status(500).json({ error: "Error al obtener estadísticas de dashboard" });
  }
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
