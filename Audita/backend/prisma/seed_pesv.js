import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { PrismaClient } from "../generated/prisma/index.js";

const prisma = new PrismaClient();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PESV_FILE = path.join(__dirname, "data", "pesv.structure.json");

function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toUpperCase();
}

function normalizeCode(value) {
  return normalizeText(value)
    .replace(/[\s_]+/g, "-")
    .replace(/[^A-Z0-9-]/g, "")
    .replace(/-+/g, "-");
}

function scoreNorma(norma) {
  const articulos = Number(norma?._count?.articulos || 0);
  const grupos = Number(norma?._count?.grupos || 0);
  const descripcion = normalizeText(norma?.descripcion) ? 1 : 0;
  return articulos * 10000 + grupos * 1000 + descripcion * 100;
}

function readPesvStructure() {
  const content = fs.readFileSync(PESV_FILE, "utf-8");
  const parsed = JSON.parse(content);

  if (!parsed?.meta?.codigo || !Array.isArray(parsed?.pasos)) {
    throw new Error("Estructura PESV invalida: faltan meta.codigo o pasos.");
  }

  return parsed;
}

async function getOrCreateTipo(tipoPreferido) {
  const normalized = String(tipoPreferido || "Resolucion").trim();

  const found = await prisma.tipoRequisito.findFirst({
    where: {
      OR: [
        { nombre: { contains: normalized, mode: "insensitive" } },
        { nombre: { contains: "Resolucion", mode: "insensitive" } },
        { nombre: { contains: "Resolución", mode: "insensitive" } }
      ]
    }
  });

  if (found) return found;

  return prisma.tipoRequisito.create({
    data: {
      nombre: normalized,
      descripcion: "Requisitos establecidos por resoluciones"
    }
  });
}

function toArticuloData(item, normaId, grupoNormaId) {
  return {
    normaId,
    grupoNormaId,
    numero: String(item.codigo || "").trim(),
    titulo: String(item.nivel || "").trim(),
    texto: String(item.requisito || "").trim(),
    modo_verificacion: String(item.documentoSugerido || "").trim(),
    contenido_entregable: String(item.observacionBase || "").trim()
  };
}

async function main() {
  const pesv = readPesvStructure();
  const { meta, pasos } = pesv;

  const tipo = await getOrCreateTipo(meta.tipoPreferido);

  const codigoMeta = normalizeCode(meta.codigo);
  const candidatas = await prisma.norma.findMany({
    where: {
      OR: [
        { codigo: meta.codigo },
        { codigo: { contains: "PESV", mode: "insensitive" } },
        { titulo: { contains: "PESV", mode: "insensitive" } }
      ]
    },
    include: {
      _count: {
        select: {
          articulos: true,
          grupos: true
        }
      }
    }
  });

  const coincidencias = candidatas.filter((n) => {
    const code = normalizeCode(n.codigo);
    const title = normalizeText(n.titulo);
    return code === codigoMeta || code.startsWith("PESV") || title.includes("PESV");
  });

  const normaExistente = [...coincidencias].sort((a, b) => {
    const scoreDiff = scoreNorma(b) - scoreNorma(a);
    if (scoreDiff !== 0) return scoreDiff;
    return Number(a.id || 0) - Number(b.id || 0);
  })[0] || null;

  let norma;
  if (normaExistente) {
    norma = await prisma.norma.update({
      where: { id: normaExistente.id },
      data: {
        titulo: meta.titulo,
        descripcion: meta.descripcion,
        tipoId: tipo.id
      }
    });
  } else {
    norma = await prisma.norma.create({
      data: {
        codigo: meta.codigo,
        titulo: meta.titulo,
        descripcion: meta.descripcion,
        tipoId: tipo.id
      }
    });
  }

  let gruposCreados = 0;
  let gruposActualizados = 0;
  let articulosCreados = 0;
  let articulosActualizados = 0;

  for (const paso of pasos) {
    const pasoNombre = String(paso.nombre || "").trim();
    const pasoOrden = Number(paso.numero || 0) || null;

    if (!pasoNombre) {
      continue;
    }

    const grupoExistente = await prisma.normaGrupo.findFirst({
      where: {
        normaId: norma.id,
        nombre: pasoNombre
      }
    });

    let grupo;
    if (grupoExistente) {
      grupo = await prisma.normaGrupo.update({
        where: { id: grupoExistente.id },
        data: {
          orden: pasoOrden,
          descripcion: `Estructura PESV - ${pasoNombre}`
        }
      });
      gruposActualizados += 1;
    } else {
      grupo = await prisma.normaGrupo.create({
        data: {
          normaId: norma.id,
          nombre: pasoNombre,
          orden: pasoOrden,
          descripcion: `Estructura PESV - ${pasoNombre}`
        }
      });
      gruposCreados += 1;
    }

    const items = Array.isArray(paso.items) ? paso.items : [];
    for (const item of items) {
      const numero = String(item.codigo || "").trim();
      if (!numero) continue;

      const existente = await prisma.articulo.findFirst({
        where: {
          normaId: norma.id,
          grupoNormaId: grupo.id,
          numero
        }
      });

      const data = toArticuloData(item, norma.id, grupo.id);

      if (existente) {
        await prisma.articulo.update({
          where: { id: existente.id },
          data
        });
        articulosActualizados += 1;
      } else {
        await prisma.articulo.create({ data });
        articulosCreados += 1;
      }
    }
  }

  console.log("PESV procesado correctamente");
  console.log(`Norma ID: ${norma.id}`);
  console.log(`Grupos creados: ${gruposCreados}`);
  console.log(`Grupos actualizados: ${gruposActualizados}`);
  console.log(`Items creados: ${articulosCreados}`);
  console.log(`Items actualizados: ${articulosActualizados}`);
}

main()
  .catch((error) => {
    console.error("Error en seed_pesv:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
