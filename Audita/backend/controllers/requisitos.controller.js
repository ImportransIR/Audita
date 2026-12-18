import { prisma } from '../prisma.js';

function normalizeText(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toUpperCase();
}

function normalizeCode(value) {
  const text = normalizeText(value);
  if (!text) return '';

  return text
    .replace(/[\s_]+/g, '-')
    .replace(/[^A-Z0-9-]/g, '')
    .replace(/-+/g, '-');
}

function codeMergeKey(value) {
  const code = normalizeCode(value);
  if (!code) return '';

  if (code.includes('PESV')) return code;

  const digits = code.match(/\d{4,}/g);
  if (digits && digits.length > 0) {
    // Consolidamos variaciones como 40234, RES-40234, RESOLUCION-40234.
    return `RES-${digits[0]}`;
  }

  return code;
}

function normalizeTitle(value) {
  return normalizeText(value)
    .replace(/[^A-Z0-9 ]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeNormKey(norma) {
  // Una norma con criterios o auditorías es siempre una entrada propia (p. ej. variantes
  // por cliente o copias duplicadas). Solo se consolidan los registros vacíos repetidos.
  const tieneContenido =
    Number(norma?._count?.articulos || 0) > 0 || Number(norma?._count?.evaluaciones || 0) > 0;
  if (tieneContenido) return `ID:${norma?.id ?? 'NA'}`;

  const codigo = codeMergeKey(norma?.codigo);
  if (codigo) return `C:${codigo}`;

  const titulo = normalizeTitle(norma?.titulo);
  if (titulo) return `T:${titulo}`;

  return `ID:${norma?.id ?? 'NA'}`;
}

function scoreNorma(norma) {
  const articulos = Number(norma?._count?.articulos || 0);
  const grupos = Number(norma?._count?.grupos || 0);
  const descripcion = normalizeText(norma?.descripcion) ? 1 : 0;
  const codigo = normalizeCode(norma?.codigo) ? 1 : 0;
  const titulo = normalizeTitle(norma?.titulo) ? 1 : 0;

  return articulos * 10000 + grupos * 1000 + descripcion * 100 + codigo * 10 + titulo;
}

function pickRepresentative(normas) {
  return [...normas].sort((a, b) => {
    const scoreDiff = scoreNorma(b) - scoreNorma(a);
    if (scoreDiff !== 0) return scoreDiff;
    return Number(a.id || 0) - Number(b.id || 0);
  })[0];
}

function firstNonEmpty(values, fallback = '-') {
  for (const value of values) {
    const text = String(value || '').trim();
    if (text) return text;
  }
  return fallback;
}

function isThreeStateNorm(row) {
  const tipo = normalizeText(row?.tipo?.nombre || row?.tipo || '');
  const codigo = normalizeCode(row?.codigo);
  const titulo = normalizeTitle(row?.titulo);
  return (
    tipo === 'AUDITORIA' ||
    codigo.startsWith('PESV') ||
    titulo.includes('PESV')
  );
}

function buildNormaUniqueMap(normas) {
  const grouped = new Map();

  for (const norma of normas) {
    const key = normalizeNormKey(norma);
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(norma);
  }

  const consolidated = [];
  for (const [key, items] of grouped.entries()) {
    const base = pickRepresentative(items);

    // Evita sumar doble cuando existen clones de la misma norma.
    const cantidad = Number(base?._count?.articulos || 0);

    consolidated.push({
      uniqueKey: key,
      id: base.id,
      tipoId: base.tipoId,
      tipo: firstNonEmpty([base?.tipo?.nombre, ...items.map(i => i?.tipo?.nombre)], 'Sin tipo'),
      codigo: firstNonEmpty([base.codigo, ...items.map(i => i.codigo)]),
      titulo: firstNonEmpty([base.titulo, ...items.map(i => i.titulo)]),
      descripcion: firstNonEmpty([base.descripcion, ...items.map(i => i.descripcion)]),
      cantidad,
    });
  }

  return consolidated.sort((a, b) => {
    const codeA = normalizeCode(a.codigo);
    const codeB = normalizeCode(b.codigo);
    if (codeA && codeB && codeA !== codeB) return codeA.localeCompare(codeB, 'es');
    return normalizeTitle(a.titulo).localeCompare(normalizeTitle(b.titulo), 'es');
  });
}

// Lista de requisitos para la tabla principal
export async function obtenerRequisitos(req, res) {
  try {
    const normas = await prisma.norma.findMany({
      orderBy: { id: 'asc' },
      include: {
        tipo: {
          select: {
            id: true,
            nombre: true
          }
        },
        _count: {
          select: {
            articulos: { where: { activo: true } },
            grupos: true,
            evaluaciones: true
          }
        }
      }
    });

    const requisitos = buildNormaUniqueMap(normas).map((norma) => ({
      ...norma,
      esAuditoria: isThreeStateNorm(norma),
    }));

    res.json(requisitos);
  } catch (error) {
    console.error('Error en obtenerRequisitos:', error);
    res.status(500).json({ error: 'Error al obtener requisitos' });
  }
}

// Resumen para el donut y el KPI
export async function obtenerResumenRequisitos(req, res) {
  try {
    const normas = await prisma.norma.findMany({
      include: {
        tipo: {
          select: {
            nombre: true
          }
        },
        _count: {
          select: {
            articulos: { where: { activo: true } },
            grupos: true,
            evaluaciones: true
          }
        }
      }
    });

    const unificadas = buildNormaUniqueMap(normas);
    const resumenMap = new Map();

    for (const norma of unificadas) {
      const nombreTipo = String(norma.tipo || 'Sin tipo');
      if (!resumenMap.has(nombreTipo)) {
        resumenMap.set(nombreTipo, 0);
      }
      resumenMap.set(nombreTipo, resumenMap.get(nombreTipo) + 1);
    }

    const detalleTipos = Array.from(resumenMap.entries()).map(([nombre, cantidad]) => ({ nombre, cantidad }));

    const totalNormas = detalleTipos.reduce((acc, curr) => acc + curr.cantidad, 0);

    res.json({
      totalNormas,
      detalleTipos
    });
  } catch (error) {
    console.error('Error en obtenerResumenRequisitos:', error);
    res.status(500).json({ error: 'Error al obtener resumen de requisitos' });
  }
}
