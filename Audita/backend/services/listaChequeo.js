// Lectura de listas de chequeo en Excel (plantilla de auditoría: encabezado + tabla con
// ID, Componente, Pregunta / criterio, Evidencia, Referencia, Aplicabilidad, Naturaleza,
// Resultado y Hallazgo). Sirve para cualquier requisito: la Res. 1811, la 40234, la 40306…
// Las columnas y los campos del encabezado se ubican por su título, no por la celda,
// para tolerar filas o columnas corridas.
import ExcelJS from "exceljs";

// Capítulos para la Res. 1811: su Excel trae un "componente" distinto por criterio (38),
// así que se agrupan por tema según el número. Se pueden cambiar en el editor de Requisitos.
export const CAPITULOS_1811 = [
  { desde: 1, hasta: 9, nombre: "Alcance, clasificación y licencia" },
  { desde: 10, hasta: 15, nombre: "Responsable y programa de protección radiológica" },
  { desde: 16, hasta: 22, nombre: "Formación, personal y dosimetría" },
  { desde: 23, hasta: 27, nombre: "Señalización, acceso y operación" },
  { desde: 28, hasta: 31, nombre: "Mantenimiento, incidentes y emergencias" },
  { desde: 32, hasta: 38, nombre: "Gestión, contratistas y cierre" },
];
export const CAPITULO_OTROS = "Otros criterios";

function capitulo1811(id) {
  const n = parseInt(String(id), 10);
  const c = CAPITULOS_1811.find((x) => n >= x.desde && n <= x.hasta);
  return c ? c.nombre : CAPITULO_OTROS;
}

/**
 * Número de criterio normalizado para emparejar el Excel con el requisito:
 * sin espacios ni tabulaciones, y sin ceros a la izquierda en cada parte
 * ("01" → "1", "1.01" → "1.1", "1.1\t" → "1.1").
 */
export function normalizarNumero(valor) {
  return String(valor ?? "")
    .replace(/\s+/g, "")
    .replace(/,/g, ".")
    .split(".")
    .map((p) => (/^\d+$/.test(p) ? String(parseInt(p, 10)) : p.toLowerCase()))
    .join(".");
}

/** Números de resolución que aparecen en un texto (1811, 40234, 0312…), para sugerir el requisito */
export function numerosDeNorma(texto) {
  return [...new Set((String(texto || "").match(/\b\d{4,5}\b/g) || []).filter((n) => !/^20\d\d$/.test(n)))];
}

/**
 * Capítulo (grupo) de cada criterio cuando el Excel crea o completa un requisito:
 * - Res. 1811: capítulos por rango de número.
 * - Si los componentes se repiten: un grupo por componente.
 * - Si no: un solo grupo.
 */
export function asignarCapitulos(criterios, textoExcel) {
  const es1811 = /\b1811\b/.test(textoExcel || "");
  const componentes = new Set(criterios.map((c) => c.componente).filter(Boolean));
  const porComponente = componentes.size > 0 && componentes.size <= Math.ceil(criterios.length * 0.6);
  for (const c of criterios) {
    c.capitulo = es1811 ? capitulo1811(c.id) : porComponente && c.componente ? c.componente : "Criterios";
  }
  return { criterio: es1811 ? "capitulos-1811" : porComponente ? "componente" : "unico" };
}

export function ordenCapitulo(nombre, criterios) {
  const i = CAPITULOS_1811.findIndex((c) => c.nombre === nombre);
  if (i >= 0) return i + 1;
  const primeros = [...new Set(criterios.map((c) => c.capitulo))];
  const j = primeros.indexOf(nombre);
  return j >= 0 ? j + 1 : 99;
}

const sinTildes = (s) =>
  String(s ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

// Campos del encabezado: etiqueta en el Excel → clave
const CAMPOS = [
  ["sede", "sede"],
  ["auditor", "auditor"],
  ["auditora", "auditora"],
  ["fecha de auditoria", "fecha"],
  ["titular de la licencia", "titular"],
  ["proceso / area", "proceso"],
  ["encargado de proteccion radiologica", "encargadoPR"],
  ["categoria autorizada", "categoria"],
  ["objetivo", "objetivo"],
  ["codigo auditoria", "codigo"],
  ["alcance y limites", "alcance"],
  ["criterio de uso", "criterioUso"],
];
const ETIQUETAS = new Map(CAMPOS);

// Columnas de la tabla: título (inicio) → clave
const COLUMNAS = [
  ["id", "id"],
  ["componente", "componente"],
  ["pregunta", "pregunta"],
  ["evidencia", "evidencia"],
  ["referencia", "referencia"],
  ["aplicabilidad", "aplicabilidad"],
  ["naturaleza", "naturaleza"],
  ["resultado", "resultado"],
  ["hallazgo", "hallazgo"],
];

const RESULTADOS = new Map([
  ["cumple", "CUMPLE"],
  ["no cumple", "NO_CUMPLE"],
  ["parcial", "PARCIAL"],
  ["cumple parcialmente", "PARCIAL"],
  ["no aplica", "NO_APLICA"],
  ["n/a", "NO_APLICA"],
  ["na", "NO_APLICA"],
  ["pendiente", null],
  ["", null],
]);

function textoCelda(cell) {
  if (!cell || cell.value === null || cell.value === undefined) return "";
  const v = cell.value;
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  if (typeof v === "object") {
    if (Array.isArray(v.richText)) return v.richText.map((r) => r.text).join("").trim();
    if ("result" in v) return String(v.result ?? "").trim(); // fórmula
    if ("text" in v) return String(v.text ?? "").trim(); // hipervínculo
  }
  return String(cell.text ?? v).trim();
}

// Las celdas combinadas repiten el valor en todas sus partes: se usa solo la principal
const esPrincipal = (cell) => !cell.isMerged || cell.master?.address === cell.address;

function fechaDe(cell) {
  const v = cell?.value;
  if (v instanceof Date && !isNaN(v)) return v;
  if (typeof v === "number" && v > 20000 && v < 80000) {
    return new Date(Math.round((v - 25569) * 86400 * 1000)); // serial de Excel
  }
  const t = textoCelda(cell);
  const m = t.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/);
  if (m) return new Date(Date.UTC(+m[3], +m[2] - 1, +m[1]));
  const iso = t.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return new Date(Date.UTC(+iso[1], +iso[2] - 1, +iso[3]));
  return null;
}

/**
 * Lee el Excel y devuelve { encabezado, criterios, resumen, advertencias, errores }.
 * No guarda nada.
 */
export async function leerListaChequeo(buffer) {
  const errores = [];
  const advertencias = [];
  const wb = new ExcelJS.Workbook();
  try {
    await wb.xlsx.load(buffer);
  } catch {
    return { errores: ["El archivo no es un Excel válido (.xlsx)."] };
  }

  // Hoja con la tabla: la que tenga una fila con "ID" y "Resultado"
  let hoja = null;
  let filaTitulos = 0;
  const cols = {};
  for (const ws of [wb.getWorksheet("Lista de chequeo"), ...wb.worksheets].filter(Boolean)) {
    for (let r = 1; r <= Math.min(40, ws.rowCount); r++) {
      const fila = ws.getRow(r);
      const titulos = {};
      fila.eachCell((cell, c) => {
        const t = sinTildes(textoCelda(cell));
        for (const [inicio, clave] of COLUMNAS) if (t.startsWith(inicio) && !titulos[clave]) titulos[clave] = c;
      });
      if (titulos.id && titulos.resultado && titulos.pregunta) {
        hoja = ws;
        filaTitulos = r;
        Object.assign(cols, titulos);
        break;
      }
    }
    if (hoja) break;
  }
  if (!hoja) {
    return {
      errores: ['No se encontró la tabla de criterios (una fila con las columnas "ID", "Pregunta / criterio" y "Resultado"). ¿Es la plantilla de lista de chequeo?'],
    };
  }

  // Encabezado: cada etiqueta conocida toma el primer valor a su derecha en la misma fila
  const encabezado = {};
  for (let r = 1; r < filaTitulos; r++) {
    const fila = hoja.getRow(r);
    const celdas = [];
    fila.eachCell((cell, c) => { if (esPrincipal(cell)) celdas.push({ c, cell, t: textoCelda(cell) }); });
    for (let i = 0; i < celdas.length; i++) {
      const clave = ETIQUETAS.get(sinTildes(celdas[i].t));
      if (!clave || encabezado[clave] !== undefined) continue;
      const valor = celdas.slice(i + 1).find((x) => x.t && !ETIQUETAS.has(sinTildes(x.t)));
      if (clave === "fecha") {
        const f = valor ? fechaDe(valor.cell) : null;
        encabezado.fecha = f ? f.toISOString().slice(0, 10) : "";
        if (!f) advertencias.push("No se pudo leer la fecha de auditoría; se usará la fecha de hoy.");
      } else if (clave === "auditor" && valor && (typeof valor.cell.value === "number" || valor.cell.value instanceof Date)) {
        encabezado.auditor = "";
        advertencias.push(`La celda "Auditor" (${valor.cell.address}) tiene un número o fecha (${valor.t}) en lugar de un nombre; se deja vacía.`);
      } else {
        encabezado[clave] = valor ? valor.t : "";
      }
    }
  }
  encabezado.tituloLista = textoCelda(hoja.getCell("A1"));
  encabezado.subtituloLista = textoCelda(hoja.getCell("A2"));

  // Criterios
  const criterios = [];
  let vacias = 0;
  // Si el ID se escribió como número, Excel guarda 5.10 como 5.1. Se recupera por el orden:
  // un "5.1" que viene justo después del "5.9" es el 5.10 (igual 6.2 después de 6.19 → 6.20).
  const ultimoMenor = new Map();
  const idsCorregidos = [];
  let idsNumericos = false;
  for (let r = filaTitulos + 1; r <= hoja.rowCount && vacias < 3; r++) {
    const fila = hoja.getRow(r);
    const get = (k) => (cols[k] ? textoCelda(fila.getCell(cols[k])) : "");
    let idTxt = get("id");
    const valorId = cols.id ? fila.getCell(cols.id).value : null;
    if (typeof valorId === "number") idsNumericos = true;
    const partes = /^(\d+)\.(\d+)$/.exec(idTxt);
    if (partes) {
      const [, mayor, menorTxt] = partes;
      let menor = Number(menorTxt);
      if (typeof valorId === "number" && menorTxt.length === 1 && ultimoMenor.get(mayor) === menor * 10 - 1) {
        menor *= 10;
        idsCorregidos.push(`${idTxt} → ${mayor}.${menor}`);
        idTxt = `${mayor}.${menor}`;
      }
      ultimoMenor.set(mayor, menor);
    }
    const pregunta = get("pregunta");
    if (!idTxt && !pregunta) { vacias++; continue; }
    vacias = 0;
    const id = /^\d+$/.test(idTxt) ? idTxt.padStart(2, "0") : idTxt;
    const resTxt = get("resultado");
    const clave = sinTildes(resTxt);
    let resultado = null;
    if (RESULTADOS.has(clave)) resultado = RESULTADOS.get(clave);
    else advertencias.push(`Criterio ${id}: resultado "${resTxt}" no reconocido; queda como pendiente.`);
    if (!id) advertencias.push(`Fila ${r}: criterio sin ID; se omite.`);
    if (!id) continue;
    criterios.push({
      id,
      clave: normalizarNumero(id),
      fila: r,
      componente: get("componente"),
      pregunta,
      evidencia: get("evidencia"),
      referencia: get("referencia"),
      aplicabilidad: get("aplicabilidad"),
      naturaleza: get("naturaleza"),
      resultado,
      resultadoTexto: resTxt || "Pendiente",
      hallazgo: get("hallazgo"),
    });
  }

  if (criterios.length === 0) errores.push("La tabla de criterios está vacía.");
  const repetidos = criterios.map((c) => c.clave).filter((id, i, a) => a.indexOf(id) !== i);
  if (repetidos.length) {
    errores.push(
      `Hay criterios con el ID repetido: ${[...new Set(repetidos)].join(", ")}.` +
        (idsNumericos ? ' La columna ID tiene números: Excel convierte 5.10 en 5.1. Dé a la columna ID formato "Texto" y escriba de nuevo esos ID.' : "")
    );
  }
  if (idsCorregidos.length) {
    advertencias.push(`La columna ID tiene números y Excel quitó el cero final; se interpretaron por el orden: ${idsCorregidos.join(", ")}. Verifíquelos.`);
  }
  if (!encabezado.sede) advertencias.push('El campo "Sede" está vacío.');

  const resumen = { total: criterios.length, CUMPLE: 0, PARCIAL: 0, NO_CUMPLE: 0, NO_APLICA: 0, PENDIENTE: 0 };
  for (const c of criterios) resumen[c.resultado ?? "PENDIENTE"]++;
  const evaluables = resumen.total - resumen.NO_APLICA; // igual que el informe: pendiente cuenta 0
  resumen.cumplimiento = evaluables ? Math.round(((resumen.CUMPLE * 2 + resumen.PARCIAL) / (evaluables * 2)) * 100) : 0;
  if (resumen.PENDIENTE) {
    advertencias.push(`${resumen.PENDIENTE} criterio(s) están pendientes: la auditoría quedará "En proceso" y no saldrá en Reportes hasta completarlos en Audita.`);
  }

  const textoExcel = `${encabezado.tituloLista} ${encabezado.subtituloLista} ${hoja.name}`;
  asignarCapitulos(criterios, textoExcel);

  return { hoja: hoja.name, encabezado, criterios, resumen, advertencias, errores, numerosNorma: numerosDeNorma(textoExcel) };
}
