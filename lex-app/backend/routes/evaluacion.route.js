import express from "express";
import { prisma } from "../prisma.js";  

const router = express.Router();


/* ========================
   ESTADOS y HELPERS
======================== */
const ESTADO = {
  SIN_INICIAR: 1,
  EN_PROCESO: 2,
  TERMINADO: 3,
};

// Calcula el estado a partir de los ítems (no escribe en DB)
async function calcularEstado(evaluacionId) {
  const total = await prisma.evaluacionArticulo.count({
    where: { evaluacionid: evaluacionId },
  });

  if (total === 0) {
    return { id: ESTADO.SIN_INICIAR, nombre: "Sin iniciar" };
  }

  const respondidos = await prisma.evaluacionArticulo.count({
    where: {
      evaluacionid: evaluacionId,
      OR: [
        { NOT: { resultado3: null } }, // Auditoría (CUMPLE | PARCIAL | NO_CUMPLE)
        { NOT: { cumple: null } },     // Sí/No (true | false)
      ],
    },
  });

  if (respondidos === 0) return { id: ESTADO.SIN_INICIAR, nombre: "Sin iniciar" };
  if (respondidos < total) return { id: ESTADO.EN_PROCESO, nombre: "En proceso" };
  return { id: ESTADO.TERMINADO, nombre: "Terminado" };
}

// Calcula y PERSISTE el estado en Evaluacion.estadoId
async function actualizarEstadoEvaluacion(evaluacionId) {
  const estado = await calcularEstado(evaluacionId);
  await prisma.evaluacion.update({
    where: { id: evaluacionId },
    data: { estadoId: estado.id }, // @map("estadoid") en Prisma
  });
  return estado;
}

/* ========================
   LISTADO DE ASIGNACIONES
======================== */
// Devuelve evaluaciones con cliente, norma, evaluador y el estado PERSISTIDO.
// Si alguna no tiene estadoId, lo calcula y lo guarda al vuelo.
router.get("/asignaciones", async (_req, res) => {
  try {
    const evaluaciones = await prisma.evaluacion.findMany({
      include: { cliente: true, norma: true, evaluador: true, estado: true },
      orderBy: { id: "asc" },
    });

    const result = await Promise.all(
      evaluaciones.map(async (e) => {
        if (!e.estadoId) {
          const estado = await actualizarEstadoEvaluacion(e.id);
          return { ...e, estado: { id: estado.id, nombre: estado.nombre } };
        }
        return e;
      })
    );

    res.json(result);
  } catch (err) {
    console.error("GET /asignaciones", err);
    res.status(500).json({ error: "Error al listar asignaciones" });
  }
});

/* ========================
   RUTAS GENERALES (SÍ/NO)
======================== */

router.get("/:id/articulos", async (req, res) => {
  const evaluacionId = Number(req.params.id);

  const evaluacion = await prisma.evaluacion.findUnique({
    where: { id: evaluacionId },
    include: { norma: true },
  });
  if (!evaluacion) return res.status(404).json({ error: "Evaluación no encontrada" });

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

// Guardar (sí/no) y ACTUALIZAR estado persistido
router.post("/:evalId/articulo/:articuloId/guardar", async (req, res) => {
  const evaluacionid = Number(req.params.evalId);
  const articuloid = Number(req.params.articuloId);
  const { cumple, documento, observaciones } = req.body;

  try {
    const existente = await prisma.evaluacionArticulo.findFirst({
      where: { evaluacionid, articuloid },
      select: { id: true },
    });

    if (existente) {
      await prisma.evaluacionArticulo.update({
        where: { id: existente.id },
        data: {
          cumple,
          evidencia: documento ?? null,
          observaciones: observaciones ?? null,
        },
      });
    } else {
      await prisma.evaluacionArticulo.create({
        data: {
          evaluacionid,
          articuloid,
          cumple,
          evidencia: documento ?? null,
          observaciones: observaciones ?? null,
        },
      });
    }

    const estado = await actualizarEstadoEvaluacion(evaluacionid);
    return res.json({ ok: true, estado });
  } catch (e) {
    console.error("POST /:evalId/articulo/:articuloId/guardar", e);
    return res.status(500).json({ error: "Error al guardar el ítem" });
  }
});

// Progreso (sí/no): siguiente artículo pendiente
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
      select: { articuloid: true, cumple: true, resultado3: true },
    });

    if (articulosEvaluacion.length === 0) {
      const primero = await prisma.articulo.findFirst({
        where: { normaId: evaluacion.normaId },
        orderBy: { id: "asc" },
      });
      return res.json({ articuloId: primero?.id ?? null });
    }

    const pendiente = articulosEvaluacion.find(
      (a) => a.cumple === null && a.resultado3 === null
    );
    const articuloId = pendiente ? pendiente.articuloid : articulosEvaluacion[0].articuloid;

    res.json({ articuloId });
  } catch (error) {
    console.error("Error en /:id/progreso:", error);
    res.status(500).json({ error: "Error al obtener progreso de evaluación" });
  }
});

// ¿Finalizada? (sí/no o auditoría): todas las filas respondidas
router.get("/:id/finalizada", async (req, res) => {
  const evaluacionId = Number(req.params.id);

  try {
    const total = await prisma.evaluacionArticulo.count({
      where: { evaluacionid: evaluacionId },
    });

    if (total === 0) return res.json({ finalizada: false });

    const contestadas = await prisma.evaluacionArticulo.count({
      where: {
        evaluacionid: evaluacionId,
        OR: [{ NOT: { cumple: null } }, { NOT: { resultado3: null } }],
      },
    });

    res.json({ finalizada: total > 0 && total === contestadas });
  } catch (e) {
    console.error("GET /:id/finalizada", e);
    res.status(500).json({ error: "Error al verificar finalización" });
  }
});

// Datos generales de la evaluación (incluye estado persistido)
router.get("/:id", async (req, res) => {
  const evaluacionId = Number(req.params.id);

  try {
    const evaluacion = await prisma.evaluacion.findUnique({
      where: { id: evaluacionId },
      include: {
        norma: true,
        cliente: true,
        estado: true,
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

/* ========================
   AUDITORÍA (Resultado3)
======================== */

// Artículos de auditoría con grupo, número y resultado3 (incluye articuloId)
router.get("/:id/auditoria/articulos", async (req, res) => {
  const evaluacionId = Number(req.params.id);

  try {
    const evaluacion = await prisma.evaluacion.findUnique({
      where: { id: evaluacionId },
      include: { norma: { include: { tipo: true } } },
    });
    if (!evaluacion) return res.status(404).json({ error: "Evaluación no encontrada" });

    const esAuditoria =
      (evaluacion.norma?.tipo?.nombre === "Auditoría") ||
      (evaluacion.norma?.tipoId === 3);
    if (!esAuditoria) return res.status(400).json({ error: "Solo aplica para Auditoría" });

    // Trae datos + orden inicial por grupo e ID (estable)
    const rows = await prisma.evaluacionArticulo.findMany({
      where: { evaluacionid: evaluacionId },
      include: {
        Articulo: {
          select: {
            id: true,
            numero: true,
            titulo: true,
            texto: true,
            modo_verificacion: true,
            contenido_entregable: true,
          },
        },
        grupo: { select: { id: true, nombre: true, orden: true } },
      },
      orderBy: [
        { grupo: { orden: "asc" } },
        { Articulo: { id: "asc" } },
      ],
    });

    // Mapeo para el front (incluye articuloId)
    const items = rows.map((e) => ({
      idEA: e.id,
      articuloId: e.articuloid ?? e.Articulo?.id ?? null,
      grupo: e.grupo ? { id: e.grupo.id, nombre: e.grupo.nombre, orden: e.grupo.orden } : null,
      numero: e.Articulo?.numero || "",
      titulo: e.Articulo?.titulo || "",
      texto: e.Articulo?.texto || "",
      modoVerificacion: e.Articulo?.modo_verificacion || "",
      contenidoEntregable: e.Articulo?.contenido_entregable || "",
      resultado3: e.resultado3 ?? null,
      documento: e.evidencia || "",
      observaciones: e.observaciones || "",
    }));

    // Orden robusto por número (1.2 < 1.10)
    const norm = (num = "") =>
      String(num).split(".")
        .map((n) => n.replace(/\D+/g, ""))
        .map((n) => n.padStart(4, "0"))
        .join(".");

    items.sort((a, b) => {
      const go = (a.grupo?.orden ?? 999) - (b.grupo?.orden ?? 999);
      if (go !== 0) return go;
      return norm(a.numero).localeCompare(norm(b.numero));
    });

    return res.json(items);
  } catch (e) {
    console.error('GET /:id/auditoria/articulos', e);
    return res.status(500).json({ error: "Error al obtener artículos de auditoría" });
  }
});


// Guardar ítem de auditoría (3 vías) y ACTUALIZAR estado persistido
router.put("/auditoria/item/:idEA", async (req, res) => {
  const idEA = Number(req.params.idEA);
  const { resultado3, documento, observaciones } = req.body || {};

  try {
    const permitidos = [null, "CUMPLE", "PARCIAL", "NO_CUMPLE"];
    const valor = resultado3 ?? null;
    if (!permitidos.includes(valor)) {
      return res.status(400).json({ error: "resultado3 inválido" });
    }

    const ea = await prisma.evaluacionArticulo.findUnique({
      where: { id: idEA },
      select: { evaluacionid: true },
    });
    if (!ea) return res.status(404).json({ error: "Ítem no encontrado" });

    await prisma.evaluacionArticulo.update({
      where: { id: idEA },
      data: {
        resultado3: valor,
        evidencia: documento ?? null,
        observaciones: observaciones ?? null,
      },
    });

    const estado = await actualizarEstadoEvaluacion(ea.evaluacionid);
    return res.status(200).json({ ok: true, estado });
  } catch (e) {
    console.error("PUT /auditoria/item/:idEA", e);
    return res.status(500).json({ error: "Error al guardar el ítem de auditoría" });
  }
});

// Progreso de auditoría: siguiente con resultado3 === null
router.get("/:id/auditoria/progreso", async (req, res) => {
  const evaluacionId = Number(req.params.id);

  try {
    const ea = await prisma.evaluacionArticulo.findMany({
      where: { evaluacionid: evaluacionId },
      orderBy: { articuloid: "asc" },
      select: { articuloid: true, resultado3: true },
    });

    if (ea.length === 0) return res.json({ articuloId: null });

    const pendiente = ea.find((x) => x.resultado3 === null);
    const articuloId = pendiente ? pendiente.articuloid : ea[0].articuloid;

    res.json({ articuloId });
  } catch (e) {
    console.error("GET /:id/auditoria/progreso", e);
    res.status(500).json({ error: "Error al obtener progreso de auditoría" });
  }
});

// ¿Finalizada auditoría? (todas con resultado3 != null)
router.get("/:id/auditoria/finalizada", async (req, res) => {
  const evaluacionId = Number(req.params.id);

  try {
    const total = await prisma.evaluacionArticulo.count({
      where: { evaluacionid: evaluacionId },
    });
    const contestadas = await prisma.evaluacionArticulo.count({
      where: { evaluacionid: evaluacionId, NOT: { resultado3: null } },
    });

    res.json({ finalizada: total > 0 && total === contestadas });
  } catch (e) {
    console.error("GET /:id/auditoria/finalizada", e);
    res.status(500).json({ error: "Error al verificar finalización" });
  }
});

export default router;
