// Cargar una auditoría desde una lista de chequeo en Excel, para cualquier requisito.
// Flujo: vista previa (no guarda) → confirmar (crea la auditoría y queda lista para el informe PDF).
// Las filas del Excel se emparejan con los criterios del requisito por su número (ID).
import express from "express";
import multer from "multer";
import { prisma } from "../prisma.js";
import { leerListaChequeo, normalizarNumero, ordenCapitulo, CAPITULO_OTROS } from "../services/listaChequeo.js";

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ok = /\.xlsx$/i.test(file.originalname) ||
      file.mimetype === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
    cb(ok ? null : new Error("Solo se aceptan archivos Excel .xlsx"), ok);
  },
}).single("archivo");

function recibirArchivo(req, res, next) {
  upload(req, res, (err) => {
    if (err) return res.status(400).json({ error: err.message || "No se pudo leer el archivo" });
    if (!req.file) return res.status(400).json({ error: "Adjunte el archivo Excel" });
    req.file.originalname = Buffer.from(req.file.originalname, "latin1").toString("utf8"); // multer: latin1
    next();
  });
}

const ESTADO = { SIN_INICIAR: 1, EN_PROCESO: 2, TERMINADO: 3 };

async function auditoriasConCodigo(codigo) {
  if (!codigo) return [];
  return prisma.evaluacion.findMany({
    where: { encabezado: { path: ["codigo"], equals: codigo } },
    select: { id: true, creadoEn: true, cliente: { select: { nombre: true } } },
  });
}

async function listarNormas() {
  const normas = await prisma.norma.findMany({
    select: { id: true, codigo: true, titulo: true, _count: { select: { articulos: { where: { activo: true } } } } },
    orderBy: { titulo: "asc" },
  });
  return normas.map((n) => ({ id: n.id, codigo: n.codigo, titulo: n.titulo, criterios: n._count.articulos }));
}

const textoBase = (t) => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().slice(0, 60);

/**
 * Sugiere el requisito al que corresponde el Excel: el que más criterios comparte con él
 * (mismo número; en empate, mismo texto de la pregunta). Si ninguno comparte criterios,
 * el que tenga en su código o título el número de resolución del Excel (p. ej. uno vacío).
 */
async function sugerirNorma(normas, criterios, numeros) {
  const articulos = await prisma.articulo.findMany({ where: { activo: true }, select: { normaId: true, numero: true, texto: true } });
  const porNorma = new Map();
  for (const a of articulos) {
    if (!porNorma.has(a.normaId)) porNorma.set(a.normaId, new Map());
    const k = normalizarNumero(a.numero);
    if (k && !porNorma.get(a.normaId).has(k)) porNorma.get(a.normaId).set(k, textoBase(a.texto));
  }
  const mencion = (n) => (numeros || []).some((num) => new RegExp(`\\b${num}\\b`).test(`${n.codigo} ${n.titulo}`));
  const puntajes = normas.map((n) => {
    const mapa = porNorma.get(n.id) || new Map();
    let numero = 0, texto = 0;
    for (const c of criterios) {
      if (!mapa.has(c.clave)) continue;
      numero++;
      if (mapa.get(c.clave) && mapa.get(c.clave) === textoBase(c.pregunta)) texto++;
    }
    return { n, numero, texto, mencion: mencion(n) };
  });
  puntajes.sort((a, b) => b.numero - a.numero || b.texto - a.texto || b.mencion - a.mencion || b.n.criterios - a.n.criterios || a.n.id - b.n.id);
  const mejor = puntajes[0];
  // Solo se sugiere si comparte de verdad los criterios: la mitad por número o un tercio por texto.
  // (Antes bastaba un número: un requisito con un solo criterio "1" se sugería para cualquier Excel.)
  const total = criterios.length || 1;
  if (mejor && (mejor.numero >= total / 2 || mejor.texto >= total / 3)) return mejor.n.id;
  const porTitulo = puntajes.filter((p) => p.mencion).sort((a, b) => b.n.criterios - a.n.criterios || a.n.id - b.n.id)[0];
  return porTitulo?.n.id ?? null;
}

// Cruce entre las filas del Excel y los criterios activos del requisito
async function cruzar(normaId, criterios) {
  const articulos = await prisma.articulo.findMany({
    where: { normaId, activo: true },
    select: { id: true, numero: true, texto: true },
    orderBy: { id: "asc" },
  });
  const porClave = new Map();
  for (const a of articulos) {
    const k = normalizarNumero(a.numero);
    if (k && !porClave.has(k)) porClave.set(k, a);
  }
  const claves = new Set(criterios.map((c) => c.clave));
  return {
    normaId,
    criteriosRequisito: articulos.length,
    coinciden: criterios.filter((c) => porClave.has(c.clave)).length,
    // mismo número pero la pregunta es otra: probablemente no es el requisito correcto
    textoDistinto: criterios
      .filter((c) => {
        const a = porClave.get(c.clave);
        if (!a) return false;
        const t1 = textoBase(a.texto), t2 = textoBase(c.pregunta);
        return t1 && t2 && t1.slice(0, 25) !== t2.slice(0, 25);
      })
      .map((c) => c.id),
    nuevos: criterios.filter((c) => !porClave.has(c.clave)).map((c) => c.id),
    faltantes: articulos.filter((a) => !claves.has(normalizarNumero(a.numero))).map((a) => (a.numero || "").trim() || `#${a.id}`),
  };
}

// Listas para el formulario
router.get("/opciones", async (_req, res) => {
  try {
    const [clientes, evaluadores, normas, tipos] = await Promise.all([
      prisma.cliente.findMany({ select: { id: true, nombre: true }, orderBy: { nombre: "asc" } }),
      prisma.usuario.findMany({
        where: { rol: { nombre: { in: ["admin", "evaluador"] } } },
        select: { id: true, nombre: true, email: true },
        orderBy: { nombre: "asc" },
      }),
      listarNormas(),
      prisma.tipoRequisito.findMany({ select: { id: true, nombre: true } }),
    ]);
    res.json({ clientes, evaluadores, normas, tipos: tipos.map((t) => ({ ...t, nombre: t.nombre.trim() })) });
  } catch (e) {
    console.error("GET /api/importacion/opciones", e);
    res.status(500).json({ error: "No se pudieron cargar las opciones" });
  }
});

// Vista previa: lee el Excel y lo cruza con el requisito elegido (o el sugerido). No guarda nada.
router.post("/vista-previa", recibirArchivo, async (req, res) => {
  try {
    const datos = await leerListaChequeo(req.file.buffer);
    if (datos.errores?.length) return res.status(400).json({ error: datos.errores.join(" "), ...datos });
    const normas = await listarNormas();
    const sugerida = await sugerirNorma(normas, datos.criterios, datos.numerosNorma);
    const normaId = Number(req.body.normaId) || sugerida;
    const [duplicadas, cruce] = await Promise.all([
      auditoriasConCodigo(datos.encabezado.codigo),
      normaId ? cruzar(normaId, datos.criterios) : null,
    ]);
    res.json({ archivo: req.file.originalname, ...datos, duplicadas, sugerida, cruce });
  } catch (e) {
    console.error("POST /api/importacion/vista-previa", e);
    res.status(500).json({ error: "No se pudo leer el Excel" });
  }
});

/**
 * Deja listo el requisito para la auditoría: crea el requisito (si es nuevo) y, si se pidió,
 * agrega los criterios del Excel que no tiene. No modifica los criterios existentes.
 * Devuelve el criterio (Articulo) de cada fila del Excel; las filas sin criterio se omiten.
 */
async function prepararNorma(tx, { normaId, nueva, criterios, agregarNuevos, archivo }) {
  let norma;
  if (nueva) {
    norma = await tx.norma.create({
      data: {
        titulo: nueva.titulo,
        codigo: nueva.codigo,
        tipoId: nueva.tipoId,
        descripcion: `Criterios cargados desde el Excel ${archivo}`,
      },
    });
  } else {
    norma = await tx.norma.findUnique({ where: { id: normaId } });
    if (!norma) throw Object.assign(new Error("El requisito no existe"), { status: 400 });
  }

  const articulos = await tx.articulo.findMany({ where: { normaId: norma.id, activo: true }, orderBy: { id: "asc" } });
  const porClave = new Map();
  for (const a of articulos) {
    const k = normalizarNumero(a.numero);
    if (k && !porClave.has(k)) porClave.set(k, a);
  }

  const grupos = await tx.normaGrupo.findMany({ where: { normaId: norma.id } });
  const grupoPorNombre = new Map(grupos.map((g) => [g.nombre.trim().toLowerCase(), g]));
  // Requisito "plano" (criterios sin grupo, como los antiguos): los nuevos también van sin grupo
  const plano = grupos.length === 0 && articulos.length > 0;
  const ordenBase = grupos.reduce((m, g) => Math.max(m, g.orden ?? 0), 0);

  let agregados = 0;
  const omitidos = [];
  for (const c of criterios) {
    if (porClave.has(c.clave)) continue;
    if (!agregarNuevos && !nueva && articulos.length > 0) { omitidos.push(c.id); continue; } // vacío: siempre se llena
    let grupoNormaId = null;
    if (!plano) {
      const nombre = c.capitulo || CAPITULO_OTROS;
      let g = grupoPorNombre.get(nombre.trim().toLowerCase());
      if (!g) {
        g = await tx.normaGrupo.create({
          data: { normaId: norma.id, nombre, orden: ordenBase + ordenCapitulo(nombre, criterios), descripcion: "" },
        });
        grupoPorNombre.set(nombre.trim().toLowerCase(), g);
      }
      grupoNormaId = g.id;
    }
    const art = await tx.articulo.create({
      data: {
        normaId: norma.id,
        grupoNormaId,
        numero: c.id,
        titulo: c.componente || null,
        texto: c.pregunta,
        modo_verificacion: c.evidencia || null,
        referencia: c.referencia || null,
        aplicabilidad: c.aplicabilidad || null,
        naturaleza: c.naturaleza || null,
      },
    });
    porClave.set(c.clave, art);
    agregados++;
  }

  const gruposFinal = await tx.normaGrupo.findMany({ where: { normaId: norma.id } });
  return { norma, porClave, gruposPorId: new Map(gruposFinal.map((g) => [g.id, g])), agregados, omitidos };
}

// Confirmar: crea la auditoría con los resultados del Excel
router.post("/", recibirArchivo, async (req, res) => {
  const clienteId = Number(req.body.clienteId);
  const evaluadorId = Number(req.body.evaluadorId);
  const esNueva = req.body.normaId === "nueva";
  const normaId = esNueva ? null : Number(req.body.normaId);
  const agregarNuevos = String(req.body.agregarNuevos ?? "true") === "true";
  const permitirDuplicado = String(req.body.permitirDuplicado) === "true";

  if (!clienteId || !evaluadorId) return res.status(400).json({ error: "Seleccione el cliente y el evaluador" });
  if (!esNueva && !normaId) return res.status(400).json({ error: "Seleccione el requisito al que corresponde el Excel" });
  let nueva = null;
  if (esNueva) {
    const titulo = String(req.body.nuevaTitulo || "").trim();
    const codigo = String(req.body.nuevaCodigo || "").trim();
    const tipoId = Number(req.body.nuevaTipoId);
    if (!titulo || !codigo || !tipoId) return res.status(400).json({ error: "Para el requisito nuevo indique título, código y tipo" });
    nueva = { titulo, codigo, tipoId };
  }

  try {
    const datos = await leerListaChequeo(req.file.buffer);
    if (datos.errores?.length) return res.status(400).json({ error: datos.errores.join(" ") });

    const duplicadas = await auditoriasConCodigo(datos.encabezado.codigo);
    if (duplicadas.length && !permitirDuplicado) {
      return res.status(409).json({
        error: `Ya existe una auditoría con el código ${datos.encabezado.codigo} (#${duplicadas.map((d) => d.id).join(", #")}).`,
        duplicadas,
      });
    }

    const [cliente, evaluador] = await Promise.all([
      prisma.cliente.findUnique({ where: { id: clienteId } }),
      prisma.usuario.findUnique({ where: { id: evaluadorId } }),
    ]);
    if (!cliente) return res.status(400).json({ error: "El cliente no existe" });
    if (!evaluador) return res.status(400).json({ error: "El evaluador no existe" });

    const { encabezado } = datos;
    const creadoEn = encabezado.fecha ? new Date(`${encabezado.fecha}T12:00:00Z`) : new Date();

    const resultado = await prisma.$transaction(
      async (tx) => {
        const prep = await prepararNorma(tx, {
          normaId, nueva, criterios: datos.criterios, agregarNuevos, archivo: req.file.originalname,
        });
        const incluidos = datos.criterios.filter((c) => prep.porClave.has(c.clave));
        if (incluidos.length === 0) {
          throw Object.assign(new Error("Ningún criterio del Excel coincide con el requisito elegido. Revise que sea el requisito correcto o permita agregar los criterios."), { status: 400 });
        }
        const respondidos = incluidos.filter((c) => c.resultado).length;
        const estadoId = respondidos === 0 ? ESTADO.SIN_INICIAR : respondidos < incluidos.length ? ESTADO.EN_PROCESO : ESTADO.TERMINADO;

        const evaluacion = await tx.evaluacion.create({
          data: {
            clienteId,
            normaId: prep.norma.id,
            evaluadorId,
            lugar: (encabezado.sede || cliente.nombre).replace(/\s*\n\s*/g, " – "),
            creadoEn,
            estadoId,
            encabezado,
            origen: "excel",
            archivoOrigen: req.file.buffer,
            archivoOrigenNombre: req.file.originalname,
          },
        });

        // Grupos de la evaluación: los del requisito que tengan criterios en el Excel
        const grupoEval = new Map();
        for (const c of incluidos) {
          const art = prep.porClave.get(c.clave);
          if (!art.grupoNormaId || grupoEval.has(art.grupoNormaId)) continue;
          const gNorma = prep.gruposPorId.get(art.grupoNormaId);
          const g = await tx.grupoEvaluacion.create({
            data: { auditoriaId: evaluacion.id, nombre: gNorma.nombre, orden: gNorma.orden ?? 99 },
          });
          grupoEval.set(art.grupoNormaId, g.id);
        }

        await tx.evaluacionArticulo.createMany({
          data: incluidos.map((c) => {
            const art = prep.porClave.get(c.clave);
            return {
              evaluacionid: evaluacion.id,
              articuloid: art.id,
              grupoId: art.grupoNormaId ? grupoEval.get(art.grupoNormaId) : null,
              resultado3: c.resultado,
              observaciones: c.hallazgo || null,
              fecharevision: c.resultado ? creadoEn : null,
            };
          }),
        });

        const resumen = { total: incluidos.length, CUMPLE: 0, PARCIAL: 0, NO_CUMPLE: 0, NO_APLICA: 0, PENDIENTE: 0 };
        for (const c of incluidos) resumen[c.resultado ?? "PENDIENTE"]++;
        const evaluables = resumen.total - resumen.NO_APLICA;
        resumen.cumplimiento = evaluables ? Math.round(((resumen.CUMPLE * 2 + resumen.PARCIAL) / (evaluables * 2)) * 100) : 0;

        return {
          id: evaluacion.id,
          normaId: prep.norma.id,
          normaTitulo: prep.norma.titulo,
          criteriosAgregados: prep.agregados,
          omitidos: prep.omitidos,
          estado: estadoId === ESTADO.TERMINADO ? "Terminado" : estadoId === ESTADO.EN_PROCESO ? "En proceso" : "Sin iniciar",
          resumen,
        };
      },
      { timeout: 60000, maxWait: 10000 }
    );

    res.status(201).json(resultado);
  } catch (e) {
    if (e.status) return res.status(e.status).json({ error: e.message });
    console.error("POST /api/importacion", e);
    res.status(500).json({ error: "No se pudo guardar la auditoría" });
  }
});

// Descargar el Excel original de una auditoría cargada
router.get("/:id/archivo", async (req, res) => {
  const ev = await prisma.evaluacion.findUnique({
    where: { id: Number(req.params.id) || 0 },
    select: { archivoOrigen: true, archivoOrigenNombre: true },
  });
  if (!ev?.archivoOrigen) return res.status(404).json({ error: "Esta auditoría no se cargó desde Excel" });
  res.set("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
  res.set("Content-Disposition", `attachment; filename*=UTF-8''${encodeURIComponent(ev.archivoOrigenNombre || "auditoria.xlsx")}`);
  res.send(Buffer.from(ev.archivoOrigen));
});

export default router;
