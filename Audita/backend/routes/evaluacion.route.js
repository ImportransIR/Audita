import express from "express";
import multer from "multer";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { prisma } from "../prisma.js";

const router = express.Router();

// Multer en memoria (hasta 10 MB)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

const uploadEvidencia = upload.fields([
  { name: "imagen", maxCount: 1 },
  { name: "adjunto", maxCount: 1 },
]);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ADJUNTOS_DIR = path.resolve(__dirname, "../assets/adjuntos");

const MIME_BY_EXT = {
  ".pdf": "application/pdf",
  ".doc": "application/msword",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".xls": "application/vnd.ms-excel",
  ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ".ppt": "application/vnd.ms-powerpoint",
  ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  ".txt": "text/plain",
  ".csv": "text/csv",
};

function isImageMime(mime = "") {
  return String(mime).toLowerCase().startsWith("image/");
}

function guessMimeFromBuffer(buffer) {
  if (!buffer || !buffer.length) return "application/octet-stream";
  const b = Buffer.from(buffer);

  if (b.length >= 4 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) {
    return "image/png";
  }
  if (b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) {
    return "image/jpeg";
  }
  if (b.length >= 6 && b.slice(0, 6).toString("ascii") === "GIF87a") return "image/gif";
  if (b.length >= 6 && b.slice(0, 6).toString("ascii") === "GIF89a") return "image/gif";
  if (b.length >= 12 && b.slice(0, 4).toString("ascii") === "RIFF" && b.slice(8, 12).toString("ascii") === "WEBP") {
    return "image/webp";
  }
  if (b.length >= 4 && b.slice(0, 4).toString("ascii") === "%PDF") return "application/pdf";
  if (b.length >= 2 && b[0] === 0x50 && b[1] === 0x4b) {
    return "application/vnd.openxmlformats-officedocument";
  }

  return "application/octet-stream";
}

function extFromMime(mime = "") {
  const m = String(mime).toLowerCase();
  if (m === "application/pdf") return ".pdf";
  if (m === "image/png") return ".png";
  if (m === "image/jpeg") return ".jpg";
  if (m === "image/gif") return ".gif";
  if (m === "image/webp") return ".webp";
  return "";
}

function parseEvidencia(raw) {
  if (!raw || typeof raw !== "string") {
    return { documentoNombre: "", adjunto: null };
  }
  const trimmed = raw.trim();
  if (!trimmed) return { documentoNombre: "", adjunto: null };

  try {
    const parsed = JSON.parse(trimmed);
    if (parsed && typeof parsed === "object") {
      return {
        documentoNombre: String(parsed.documentoNombre || "").trim(),
        adjunto:
          parsed.adjunto && typeof parsed.adjunto === "object"
            ? {
                path: String(parsed.adjunto.path || "").trim(),
                originalName: String(parsed.adjunto.originalName || "").trim(),
                mimeType: String(parsed.adjunto.mimeType || "").trim(),
              }
            : null,
      };
    }
  } catch {
    // compatibilidad con datos legacy: evidencia era texto plano
  }

  return { documentoNombre: trimmed, adjunto: null };
}

function stringifyEvidencia({ documentoNombre, adjunto }) {
  const nombre = String(documentoNombre || "").trim();
  if (!adjunto) return nombre || null;

  return JSON.stringify({
    documentoNombre: nombre,
    adjunto: {
      path: adjunto.path,
      originalName: adjunto.originalName,
      mimeType: adjunto.mimeType,
    },
  });
}

// Datos para guardar un documento adjunto EN LA BASE (no en disco: Render lo borra al reiniciar)
function datosAdjunto(file) {
  if (!file) return {};
  // multer entrega el nombre como latin1: se re-decodifica para no dañar tildes y eñes
  const nombre = file.originalname
    ? Buffer.from(file.originalname, "latin1").toString("utf8")
    : "adjunto.bin";
  const ext = path.extname(nombre).toLowerCase();
  return {
    adjunto: file.buffer,
    adjuntoNombre: nombre,
    adjuntoMime: file.mimetype || MIME_BY_EXT[ext] || "application/octet-stream",
  };
}

// Info de adjunto para los listados: primero el guardado en base; si no, el legacy en disco
function infoAdjunto(ea, evidencia) {
  if (ea.adjuntoNombre) return { tiene: true, nombre: ea.adjuntoNombre };
  if (evidencia.adjunto) return { tiene: true, nombre: evidencia.adjunto.originalName || null };
  return { tiene: false, nombre: null };
}

function obtenerArchivoSubido(req) {
  const imagen = req.files?.imagen?.[0] || null;
  const adjunto = req.files?.adjunto?.[0] || null;
  return { imagen, adjunto };
}

function clasificarArchivosSubidos({ imagen, adjunto }) {
  let archivoImagen = null;
  let archivoAdjunto = adjunto || null;

  if (imagen) {
    if (isImageMime(imagen.mimetype) || isImageMime(guessMimeFromBuffer(imagen.buffer))) {
      archivoImagen = imagen;
    } else if (!archivoAdjunto) {
      // Compatibilidad: clientes viejos que envían cualquier archivo en el campo "imagen"
      archivoAdjunto = imagen;
    }
  }

  return { archivoImagen, archivoAdjunto };
}

// Todas las normas se evalúan con Cumple / Parcial / No cumple / No aplica: la única pantalla
// de evaluación que existe usa ese formato y ninguna evaluación usa el antiguo Sí/No (verificado
// el 18/12/2026). Antes solo las de tipo Auditoría o PESV se podían evaluar.
function isThreeStateNorm(norma) {
  if (norma) return true;
  if (!norma) return false;

  const tipoNombre = String(norma.tipo?.nombre || "").toLowerCase();
  const codigo = String(norma.codigo || "").toUpperCase();
  const titulo = String(norma.titulo || "").toUpperCase();

  return (
    tipoNombre === "auditoria" ||
    tipoNombre === "auditoría" ||
    norma.tipoId === 3 ||
    codigo.startsWith("PESV") ||
    titulo.includes("PESV")
  );
}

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
  // Los dos conteos van a la base al mismo tiempo (cada viaje cuesta ~200 ms)
  const [total, respondidos] = await Promise.all([
    prisma.evaluacionArticulo.count({
      where: { evaluacionid: evaluacionId },
    }),
    prisma.evaluacionArticulo.count({
      where: {
        evaluacionid: evaluacionId,
        OR: [
          { NOT: { resultado3: null } }, // Auditoría (CUMPLE | PARCIAL | NO_CUMPLE)
          { NOT: { cumple: null } },     // Sí/No (true | false)
        ],
      },
    }),
  ]);

  if (total === 0) {
    return { id: ESTADO.SIN_INICIAR, nombre: "Sin iniciar" };
  }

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
    select: { id: true },
  });
  return estado;
}

/* ========================
   LISTADO DE ASIGNACIONES
======================== */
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

  const avances = await prisma.evaluacionArticulo.findMany({
    where: { evaluacionid: evaluacionId },
    omit: { adjunto: true, imagen: true },
  });

  // Criterios activos + los archivados que ya tienen respuesta en esta evaluación
  const idsConAvance = avances.map((ea) => ea.articuloid).filter(Boolean);
  const articulos = await prisma.articulo.findMany({
    where: {
      normaId: evaluacion.normaId,
      OR: [{ activo: true }, { id: { in: idsConAvance } }],
    },
    orderBy: { id: "asc" },
  });

  const respuesta = articulos.map((a) => {
    const avance = avances.find((ea) => ea.articuloid === a.id) || {};
    const evidencia = parseEvidencia(avance.evidencia ?? "");
    return {
      id: a.id,
      numero: a.numero,
      titulo: a.titulo,
      texto: a.texto,
      modoVerificacion: a.modo_verificacion ?? "",
      contenidoEntregable: a.contenido_entregable ?? "",
      cumple: avance.cumple ?? null,
      documento: evidencia.documentoNombre ?? "",
      observaciones: avance.observaciones ?? "",
      // si quieres exponer también en SÍ/NO:
      imagenUrl: avance.imagenUrl ?? null,
      tieneAdjunto: infoAdjunto(avance, evidencia).tiene,
    };
  });

  res.json(respuesta);
});

// Guardar (sí/no) con URL/imagen y ACTUALIZAR estado
router.post("/:evalId/articulo/:articuloId/guardar", uploadEvidencia, async (req, res) => {
  const evaluacionid = Number(req.params.evalId);
  const articuloid   = Number(req.params.articuloId);

  // soporta JSON o multipart: en multipart todos llegan como string
  const cumpleStr = req.body.cumple;
  const cumple =
    cumpleStr === undefined ? null :
    (cumpleStr === true || cumpleStr === "true" ? true :
     (cumpleStr === false || cumpleStr === "false" ? false : null));

  const documento     = req.body.documento ?? null;
  const observaciones = req.body.observaciones ?? null;
  const imagen_url    = (req.body.imagen_url?.trim() || null);
  const { imagen, adjunto } = obtenerArchivoSubido(req);
  const { archivoImagen, archivoAdjunto } = clasificarArchivosSubidos({ imagen, adjunto });

  try {
    const existente = await prisma.evaluacionArticulo.findFirst({
      where: { evaluacionid, articuloid },
      select: { id: true, evidencia: true },
    });

    const evidenciaActual = parseEvidencia(existente?.evidencia || null);
    const documentoNombre = String(documento ?? evidenciaActual.documentoNombre ?? "").trim();
    // Si llega un adjunto nuevo se guarda en la base y se suelta la referencia legacy en disco
    const adjuntoLegacy = archivoAdjunto ? null : evidenciaActual.adjunto;

    const data = {
      cumple,
      evidencia: stringifyEvidencia({ documentoNombre, adjunto: adjuntoLegacy }),
      ...datosAdjunto(archivoAdjunto),
      observaciones,
      imagenUrl: imagen_url,
      ...(archivoImagen ? { imagen: archivoImagen.buffer } : {}),
    };

    if (existente) {
      await prisma.evaluacionArticulo.update({ where: { id: existente.id }, data });
    } else {
      await prisma.evaluacionArticulo.create({ data: { evaluacionid, articuloid, ...data } });
    }

    const estado = await actualizarEstadoEvaluacion(evaluacionid);
    return res.json({ ok: true, estado });
  } catch (e) {
    console.error("POST /:evalId/articulo/:articuloId/guardar", e);
    return res.status(500).json({ error: "Error al guardar el ítem" });
  }
});

/* ========================
   PROGRESO SÍ/NO y FINALIZADA
======================== */
router.get("/:id/progreso", async (req, res) => {
  const evaluacionId = Number(req.params.id);

  try {
    const [evaluacion, articulosEvaluacion] = await Promise.all([
      prisma.evaluacion.findUnique({ where: { id: evaluacionId }, select: { normaId: true } }),
      prisma.evaluacionArticulo.findMany({
        where: { evaluacionid: evaluacionId },
        orderBy: { articuloid: "asc" },
        select: { articuloid: true, cumple: true, resultado3: true },
      }),
    ]);
    if (!evaluacion) return res.status(404).json({ error: "Evaluación no encontrada" });

    if (articulosEvaluacion.length === 0) {
      const primero = await prisma.articulo.findFirst({
        where: { normaId: evaluacion.normaId, activo: true },
        orderBy: { id: "asc" },
      });
      return res.json({ articuloId: primero?.id ?? null });
    }

    const pendiente = articulosEvaluacion.find((a) => a.cumple === null && a.resultado3 === null);
    const articuloId = pendiente ? pendiente.articuloid : articulosEvaluacion[0].articuloid;

    res.json({ articuloId });
  } catch (error) {
    console.error("Error en /:id/progreso:", error);
    res.status(500).json({ error: "Error al obtener progreso de evaluación" });
  }
});

router.get("/:id/finalizada", async (req, res) => {
  const evaluacionId = Number(req.params.id);

  try {
    const [total, contestadas] = await Promise.all([
      prisma.evaluacionArticulo.count({ where: { evaluacionid: evaluacionId } }),
      prisma.evaluacionArticulo.count({
        where: { evaluacionid: evaluacionId, OR: [{ NOT: { cumple: null } }, { NOT: { resultado3: null } }] },
      }),
    ]);
    if (total === 0) return res.json({ finalizada: false });

    res.json({ finalizada: total > 0 && total === contestadas });
  } catch (e) {
    console.error("GET /:id/finalizada", e);
    res.status(500).json({ error: "Error al verificar finalización" });
  }
});

router.get("/:id/auditoria/finalizada", async (req, res) => {
  const evaluacionId = Number(req.params.id);

  try {
    const [total, contestadas] = await Promise.all([
      prisma.evaluacionArticulo.count({ where: { evaluacionid: evaluacionId } }),
      prisma.evaluacionArticulo.count({
        where: { evaluacionid: evaluacionId, OR: [{ NOT: { cumple: null } }, { NOT: { resultado3: null } }] },
      }),
    ]);
    if (total === 0) return res.json({ finalizada: false });

    res.json({ finalizada: total > 0 && total === contestadas });
  } catch (e) {
    console.error("GET /:id/auditoria/finalizada", e);
    res.status(500).json({ error: "Error al verificar finalización" });
  }
});

// Datos generales
router.get("/:id", async (req, res) => {
  const evaluacionId = Number(req.params.id);

  try {
    const evaluacion = await prisma.evaluacion.findUnique({
      where: { id: evaluacionId },
      include: { norma: true, cliente: true, estado: true },
    });
    if (!evaluacion) return res.status(404).json({ error: "Evaluación no encontrada" });

    res.json(evaluacion);
  } catch (error) {
    console.error("Error al obtener evaluación:", error);
    res.status(500).json({ error: "Error interno al buscar evaluación" });
  }
});

/* ========================
   AUDITORÍA (Resultado3)
======================== */

// Artículos de auditoría (incluye imagenUrl)
router.get("/:id/auditoria/articulos", async (req, res) => {
  const evaluacionId = Number(req.params.id);

  try {
    // Las tres consultas van a la base al mismo tiempo (cada viaje cuesta ~200 ms).
    // Para saber si hay imagen basta con sus primeros bytes: no se descargan las imágenes completas.
    const [evaluacion, cabeceras, rows] = await Promise.all([
      prisma.evaluacion.findUnique({
        where: { id: evaluacionId },
        include: { norma: { include: { tipo: true } } },
      }),
      prisma.$queryRaw`
        SELECT id, substring(imagen from 1 for 16) AS cabecera
        FROM "EvaluacionArticulo"
        WHERE evaluacionid = ${evaluacionId} AND imagen IS NOT NULL`,
      prisma.evaluacionArticulo.findMany({
        where: { evaluacionid: evaluacionId },
        omit: { adjunto: true, imagen: true },
        include: {
          Articulo: {
            select: {
              id: true, numero: true, titulo: true, texto: true,
              modo_verificacion: true, contenido_entregable: true,
            },
          },
          grupo: { select: { id: true, nombre: true, orden: true } },
        },
        orderBy: [{ grupo: { orden: "asc" } }, { Articulo: { id: "asc" } }],
      }),
    ]);
    if (!evaluacion) return res.status(404).json({ error: "Evaluación no encontrada" });

    const esAuditoria = isThreeStateNorm(evaluacion.norma);
    if (!esAuditoria) return res.status(400).json({ error: "Solo aplica para normas de auditoría o PESV" });
    const cabeceraPor = new Map(cabeceras.map((c) => [c.id, c.cabecera]));

    const items = rows.map((e) => {
      const evidencia = parseEvidencia(e.evidencia || "");
      const mimeImagen = guessMimeFromBuffer(cabeceraPor.get(e.id));

      return {
      idEA: e.id,
      articuloId: e.articuloid ?? e.Articulo?.id ?? null,
      grupo: e.grupo ? { id: e.grupo.id, nombre: e.grupo.nombre, orden: e.grupo.orden } : null,
      numero: e.Articulo?.numero || "",
      titulo: e.Articulo?.titulo || "",
      texto: e.Articulo?.texto || "",
      modoVerificacion: e.Articulo?.modo_verificacion || "",
      contenidoEntregable: e.Articulo?.contenido_entregable || "",
      resultado3: e.resultado3 ?? null,
      documento: evidencia.documentoNombre || "",
      observaciones: e.observaciones || "",
      imagenUrl: e.imagenUrl ?? null, // <- añadimos la URL si existe
      tieneImagenBinaria: isImageMime(mimeImagen),
      tieneAdjunto: infoAdjunto(e, evidencia).tiene,
      adjuntoNombre: infoAdjunto(e, evidencia).nombre,
      adjuntoUrl: infoAdjunto(e, evidencia).tiene ? `/api/evaluacion/auditoria/item/${e.id}/adjunto` : null,
      };
    });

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
    console.error("GET /:id/auditoria/articulos", e);
    return res.status(500).json({ error: "Error al obtener artículos de auditoría" });
  }
});

// Guardar auditoría (3 vías) con URL/imagen
router.put("/auditoria/item/:idEA", uploadEvidencia, async (req, res) => {
  const idEA = Number(req.params.idEA);

  const resultado3Raw = req.body.resultado3 ?? null;
  const permitidos = [null, "CUMPLE", "PARCIAL", "NO_CUMPLE", "NO_APLICA", "null"];
  if (!permitidos.includes(resultado3Raw)) {
    return res.status(400).json({ error: "resultado3 inválido" });
  }
  const resultado3 = (resultado3Raw === "null") ? null : resultado3Raw;

  const documento     = req.body.documento ?? null;
  const observaciones = req.body.observaciones ?? null;
  const imagen_url    = (req.body.imagen_url?.trim() || null);
  const { imagen, adjunto } = obtenerArchivoSubido(req);
  const { archivoImagen, archivoAdjunto } = clasificarArchivosSubidos({ imagen, adjunto });

  try {
    const ea = await prisma.evaluacionArticulo.findUnique({
      where: { id: idEA },
      select: { evaluacionid: true, evidencia: true },
    });
    if (!ea) return res.status(404).json({ error: "Ítem no encontrado" });

    const evidenciaActual = parseEvidencia(ea.evidencia || null);
    const documentoNombre = String(documento ?? evidenciaActual.documentoNombre ?? "").trim();
    const adjuntoLegacy = archivoAdjunto ? null : evidenciaActual.adjunto;

    const data = {
      resultado3,
      evidencia: stringifyEvidencia({ documentoNombre, adjunto: adjuntoLegacy }),
      ...datosAdjunto(archivoAdjunto),
      observaciones,
      imagenUrl: imagen_url,
      ...(archivoImagen ? { imagen: archivoImagen.buffer } : {}),
    };

    // select: no devolver la fila (traería de vuelta la imagen y el adjunto)
    await prisma.evaluacionArticulo.update({ where: { id: idEA }, data, select: { id: true } });

    const estado = await actualizarEstadoEvaluacion(ea.evaluacionid);
    return res.status(200).json({ ok: true, estado });
  } catch (e) {
    console.error("PUT /auditoria/item/:idEA", e);
    return res.status(500).json({ error: "Error al guardar el ítem de auditoría" });
  }
});

/* ========================
   IMAGEN BINARIA: VIEW/DOWNLOAD
======================== */
router.get("/auditoria/item/:idEA/imagen", async (req, res) => {
  const idEA = Number(req.params.idEA);
  try {
    const row = await prisma.evaluacionArticulo.findUnique({
      where: { id: idEA },
      select: { imagen: true },
    });
    if (!row || !row.imagen) return res.status(404).send("Sin imagen");

    const mime = guessMimeFromBuffer(row.imagen);
    if (!isImageMime(mime)) return res.status(404).send("Sin imagen");

    res.set("Content-Type", mime);
    res.send(Buffer.from(row.imagen));
  } catch (e) {
    console.error("GET /auditoria/item/:idEA/imagen", e);
    res.status(500).send("Error al obtener imagen");
  }
});

router.get("/auditoria/item/:idEA/adjunto", async (req, res) => {
  const idEA = Number(req.params.idEA);

  try {
    const row = await prisma.evaluacionArticulo.findUnique({
      where: { id: idEA },
      select: { evidencia: true, imagen: true, adjunto: true, adjuntoNombre: true, adjuntoMime: true },
    });
    if (!row) return res.status(404).send("Adjunto no encontrado");

    // 1) Adjunto guardado en la base
    if (row.adjunto) {
      const nombre = row.adjuntoNombre || "adjunto";
      res.set("Content-Type", row.adjuntoMime || "application/octet-stream");
      res.set("Content-Disposition", `inline; filename*=UTF-8''${encodeURIComponent(nombre)}`);
      return res.send(Buffer.from(row.adjunto));
    }

    // 2) Legacy: adjunto en disco (puede no existir si Render se reinició)
    const evidencia = parseEvidencia(row.evidencia || "");

    if (evidencia.adjunto?.path) {
      const safeName = path.basename(evidencia.adjunto.path);
      const absolutePath = path.join(ADJUNTOS_DIR, safeName);
      let fileBuffer;
      try {
        fileBuffer = await fs.readFile(absolutePath);
      } catch {
        return res.status(404).send("El adjunto ya no está disponible en el servidor (se guardó antes de la actualización).");
      }
      const ext = path.extname(safeName).toLowerCase();
      const mime = evidencia.adjunto.mimeType || MIME_BY_EXT[ext] || "application/octet-stream";

      res.set("Content-Type", mime);
      res.set(
        "Content-Disposition",
        `inline; filename*=UTF-8''${encodeURIComponent(evidencia.adjunto.originalName || safeName)}`
      );
      return res.send(fileBuffer);
    }

    // Compatibilidad con datos legacy donde un documento quedó en el binario "imagen"
    if (row.imagen) {
      const mimeLegacy = guessMimeFromBuffer(row.imagen);
      if (!isImageMime(mimeLegacy)) {
        const filename = `${(evidencia.documentoNombre || "adjunto").replace(/[^a-zA-Z0-9_-]/g, "_")}${extFromMime(mimeLegacy)}`;
        res.set("Content-Type", mimeLegacy);
        res.set("Content-Disposition", `inline; filename*=UTF-8''${encodeURIComponent(filename || "adjunto")}`);
        return res.send(Buffer.from(row.imagen));
      }
    }

    return res.status(404).send("Adjunto no encontrado");
  } catch (e) {
    console.error("GET /auditoria/item/:idEA/adjunto", e);
    return res.status(500).send("Error al obtener adjunto");
  }
});

export default router;
