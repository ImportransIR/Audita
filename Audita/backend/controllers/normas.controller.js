import { prisma } from "../prisma.js";

// Campos de un criterio (Articulo) a partir de lo que envía el editor de normas.
// Acepta tanto los nombres del modelo como los del formulario (descripcion / entregable).
function datosArticulo(a = {}) {
  return {
    titulo: a.titulo ?? "",
    numero: a.numero || "",
    texto: a.texto || a.descripcion || "",
    modo_verificacion: a.modo_verificacion || a.entregable || "",
    contenido_entregable: a.contenido_entregable || "",
  };
}

// Campos de listas de chequeo (Res. 1811) que el editor no muestra: se conservan al duplicar
function extrasArticulo(a = {}) {
  return { referencia: a.referencia ?? null, aplicabilidad: a.aplicabilidad ?? null, naturaleza: a.naturaleza ?? null };
}

function datosGrupo(g = {}, idx = 0) {
  return {
    nombre: g.nombre || `Grupo ${idx + 1}`,
    orden: g.orden ?? idx + 1,
    descripcion: g.descripcion || "",
  };
}

// Los nombres de grupo deben ser únicos dentro de la norma: cada asignación copia los grupos
// a GrupoEvaluacion, que exige nombre único por auditoría (si se repiten, asignar falla).
function grupoRepetido(grupos) {
  const vistos = new Set();
  for (let i = 0; i < (Array.isArray(grupos) ? grupos.length : 0); i++) {
    const nombre = datosGrupo(grupos[i], i).nombre;
    const clave = nombre.trim().toLowerCase();
    if (vistos.has(clave)) return nombre;
    vistos.add(clave);
  }
  return null;
}

function idValido(value) {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 ? n : null;
}

export async function crearNorma(req, res) {
  try {
    const { codigo, titulo, descripcion, grupos, articulos } = req.body;
    const tipoId = Number(req.body.tipoId);
    const repetido = grupoRepetido(grupos);
    if (repetido) {
      return res.status(400).json({ error: `Hay dos grupos llamados "${repetido.trim()}". Cambie el nombre de uno de ellos.` });
    }

    const norma = await prisma.$transaction(
      async (tx) => {
        const creada = await tx.norma.create({ data: { codigo, titulo, tipoId, descripcion } });

        // Cada criterio se crea con normaId y grupoNormaId explícitos
        for (let i = 0; i < (Array.isArray(grupos) ? grupos.length : 0); i++) {
          const grupo = await tx.normaGrupo.create({ data: { ...datosGrupo(grupos[i], i), normaId: creada.id } });
          const lista = grupos[i]?.articulos || [];
          if (lista.length > 0) {
            await tx.articulo.createMany({
              data: lista.map((a) => ({ ...datosArticulo(a), normaId: creada.id, grupoNormaId: grupo.id })),
            });
          }
        }

        // Modo compatibilidad: artículos sin grupo
        if (Array.isArray(articulos) && articulos.length > 0) {
          await tx.articulo.createMany({
            data: articulos.map((a) => ({ ...datosArticulo(a), normaId: creada.id, grupoNormaId: null })),
          });
        }
        return creada;
      },
      { timeout: 60000, maxWait: 10000 }
    );

    res.json({ id: norma.id, codigo: norma.codigo, titulo: norma.titulo });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error creando la norma", detalle: error.message });
  }
}

/**
 * Edita una norma SIN borrar resultados de auditorías.
 * - Grupos y criterios que llegan con id existente se actualizan en su lugar.
 * - Los que llegan sin id (o con un id que no pertenece a la norma) se crean.
 * - Los criterios que ya no vienen:
 *     · si tienen respuestas en alguna evaluación → se archivan (activo = false)
 *     · si no tienen respuestas → se eliminan
 * - Los grupos que ya no vienen se eliminan (los criterios archivados quedan sin grupo de norma;
 *   las evaluaciones existentes conservan su propio grupo en GrupoEvaluacion).
 * Los cambios de texto se reflejan también en las auditorías existentes (correcciones).
 * Los criterios nuevos solo aparecen en asignaciones nuevas.
 */
export async function editarNorma(req, res) {
  const normaId = idValido(req.params.id);
  if (!normaId) return res.status(400).json({ error: "Id de norma inválido" });

  try {
    const existe = await prisma.norma.findUnique({ where: { id: normaId }, select: { id: true } });
    if (!existe) return res.status(404).json({ error: "Norma no encontrada" });

    const { codigo, titulo, descripcion, grupos, articulos } = req.body;
    const tipoId = Number(req.body.tipoId);
    const repetido = grupoRepetido(grupos);
    if (repetido) {
      return res.status(400).json({ error: `Hay dos grupos llamados "${repetido.trim()}". Cambie el nombre de uno de ellos.` });
    }

    const resumen = await prisma.$transaction(
      async (tx) => {
        await tx.norma.update({ where: { id: normaId }, data: { codigo, titulo, tipoId, descripcion } });

        const gruposActuales = await tx.normaGrupo.findMany({ where: { normaId }, select: { id: true } });
        const articulosActuales = await tx.articulo.findMany({
          where: { normaId },
          select: { id: true, _count: { select: { EvaluacionArticulo: true } } },
        });

        const idsGrupos = new Set(gruposActuales.map((g) => g.id));
        const idsArticulos = new Set(articulosActuales.map((a) => a.id));
        const gruposConservados = new Set();
        const articulosConservados = new Set();
        let creados = 0;
        let actualizados = 0;

        async function guardarArticulos(lista, grupoNormaId) {
          for (const a of lista || []) {
            const data = { ...datosArticulo(a), grupoNormaId, activo: true };
            const id = idValido(a?.id);
            if (id && idsArticulos.has(id) && !articulosConservados.has(id)) {
              await tx.articulo.update({ where: { id }, data });
              articulosConservados.add(id);
              actualizados++;
            } else {
              const nuevo = await tx.articulo.create({ data: { ...data, normaId } });
              articulosConservados.add(nuevo.id);
              creados++;
            }
          }
        }

        if (Array.isArray(grupos)) {
          for (let i = 0; i < grupos.length; i++) {
            const g = grupos[i];
            const data = datosGrupo(g, i);
            const id = idValido(g?.id);
            let grupoId;
            if (id && idsGrupos.has(id) && !gruposConservados.has(id)) {
              await tx.normaGrupo.update({ where: { id }, data });
              grupoId = id;
            } else {
              const nuevo = await tx.normaGrupo.create({ data: { ...data, normaId } });
              grupoId = nuevo.id;
            }
            gruposConservados.add(grupoId);
            await guardarArticulos(g?.articulos, grupoId);
          }
        }

        if (Array.isArray(articulos)) {
          await guardarArticulos(articulos, null);
        }

        let archivados = 0;
        let eliminados = 0;
        for (const a of articulosActuales) {
          if (articulosConservados.has(a.id)) continue;
          if (a._count.EvaluacionArticulo > 0) {
            await tx.articulo.update({ where: { id: a.id }, data: { activo: false } });
            archivados++;
          } else {
            await tx.articulo.delete({ where: { id: a.id } });
            eliminados++;
          }
        }

        const gruposQuitados = [...idsGrupos].filter((id) => !gruposConservados.has(id));
        if (gruposQuitados.length > 0) {
          await tx.normaGrupo.deleteMany({ where: { id: { in: gruposQuitados } } });
        }

        return { creados, actualizados, archivados, eliminados };
      },
      { timeout: 60000, maxWait: 10000 }
    );

    res.json({ id: normaId, resumen });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al editar", detalle: error.message });
  }
}

/**
 * Duplica una norma con sus grupos y criterios ACTIVOS (sin auditorías ni respuestas),
 * para ajustarla a un cliente sin empezar de cero.
 * Body opcional: { titulo, codigo }. Por defecto: "<titulo> (copia)" y "<codigo>-COPIA".
 */
export async function duplicarNorma(req, res) {
  const origenId = idValido(req.params.id);
  if (!origenId) return res.status(400).json({ error: "Id de norma inválido" });

  try {
    const origen = await prisma.norma.findUnique({
      where: { id: origenId },
      include: {
        articulos: { where: { grupoNormaId: null, activo: true }, orderBy: [{ numero: "asc" }, { id: "asc" }] },
        grupos: {
          orderBy: { orden: "asc" },
          include: { articulos: { where: { activo: true }, orderBy: [{ numero: "asc" }, { id: "asc" }] } },
        },
      },
    });
    if (!origen) return res.status(404).json({ error: "Norma no encontrada" });

    const titulo = String(req.body?.titulo || "").trim() || `${origen.titulo.trim()} (copia)`;
    const codigo = String(req.body?.codigo || "").trim() || `${origen.codigo.trim()}-COPIA`;

    const copia = await prisma.$transaction(
      async (tx) => {
        const nueva = await tx.norma.create({
          data: {
            codigo,
            titulo,
            tipoId: origen.tipoId,
            descripcion: origen.descripcion,
            fechaPublicacion: origen.fechaPublicacion,
            urlOficial: origen.urlOficial,
          },
        });

        for (const g of origen.grupos) {
          const grupo = await tx.normaGrupo.create({
            data: { normaId: nueva.id, nombre: g.nombre, orden: g.orden, descripcion: g.descripcion },
          });
          if (g.articulos.length > 0) {
            await tx.articulo.createMany({
              data: g.articulos.map((a) => ({ ...datosArticulo(a), ...extrasArticulo(a), normaId: nueva.id, grupoNormaId: grupo.id })),
            });
          }
        }

        if (origen.articulos.length > 0) {
          await tx.articulo.createMany({
            data: origen.articulos.map((a) => ({ ...datosArticulo(a), ...extrasArticulo(a), normaId: nueva.id, grupoNormaId: null })),
          });
        }
        return nueva;
      },
      { timeout: 60000, maxWait: 10000 }
    );

    res.status(201).json({ id: copia.id, codigo: copia.codigo, titulo: copia.titulo });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error duplicando la norma", detalle: error.message });
  }
}

export async function obtenerNormaPorId(req, res) {
  const id = idValido(req.params.id);
  if (!id) return res.status(400).json({ error: "Id de norma inválido" });

  try {
    const norma = await prisma.norma.findUnique({
      where: { id },
      include: {
        articulos: {
          where: { grupoNormaId: null, activo: true }, // Artículos sueltos (modo plano viejo)
          orderBy: [{ numero: "asc" }, { id: "asc" }],
        },
        grupos: {
          include: {
            articulos: {
              where: { activo: true },
              orderBy: [{ numero: "asc" }, { id: "asc" }],
            },
          },
          orderBy: { orden: "asc" },
        },
      },
    });
    if (!norma) return res.status(404).json({ error: "No encontrada" });
    res.json(norma);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error obteniendo la norma" });
  }
}
