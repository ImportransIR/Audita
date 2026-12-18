// backend/routes/reportes.route.js
import { Router } from "express";
import https from "https";
import fs from "fs";
import path from "path";
import { spawnSync } from "child_process";
import { fileURLToPath } from "url";
import puppeteer from "puppeteer";
import chromium from "@sparticuz/chromium";
import handlebars from "handlebars";
import { prisma } from "../prisma.js";

// Helper para resaltar etiquetas
handlebars.registerHelper('highlightTags', function(text) {
  if (!text) return '';
  let escaped = handlebars.Utils.escapeExpression(text);
  
  // Buscar etiquetas OM:, NC:, NCM:, NCm:, OBS: ignorando mayúsculas/minúsculas
  // Captura hasta el primer punto, salto de línea o final del string
  const regex = /\b(OM|NCM|NC|OBS)\s*:([^.\n]*)(\.?)/gi;
  escaped = escaped.replace(regex, (match, tagRaw, content, dot) => {
    let tag = tagRaw.toUpperCase().replace(/\s/g, ''); 
    let colorClass = '';
    if (tag === 'OM') colorClass = 'tag-om';
    else if (tag === 'NCM') colorClass = 'tag-ncm';
    else if (tag === 'NC') colorClass = 'tag-nc';
    else if (tag === 'OBS') colorClass = 'tag-obs';
    
    return `<span class="highlight-block ${colorClass}"><strong>${tagRaw}:</strong>${content}${dot}</span>`;
  });
  
  // Convertir saltos de línea a <br>
  escaped = escaped.replace(/\n/g, '<br>');
  return new handlebars.SafeString(escaped);
});

const router = Router();

// __dirname para ESModules (rutas robustas a templates)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const TEMPLATES_DIR = path.resolve(__dirname, "../templates");

// Logo de Importrans para el encabezado del informe (se carga una vez)
let LOGO_INFORME = "";
try {
  LOGO_INFORME = `data:image/png;base64,${fs.readFileSync(path.join(TEMPLATES_DIR, "img", "logoIR.png")).toString("base64")}`;
} catch {
  console.warn("No se encontró templates/img/logoIR.png; el informe sale sin logo.");
}
const PUPPETEER_CACHE_DIR = process.env.PUPPETEER_CACHE_DIR || path.resolve(process.cwd(), ".cache", "puppeteer");
process.env.PUPPETEER_CACHE_DIR = PUPPETEER_CACHE_DIR;
let chromeInstallAttempted = false;

/** Genera un gráfico con quickchart y lo retorna en base64 (con verificación de status) */
function chartToBase64(chartConfig, { version, width, height } = {}) {
  const extra = [
    version ? `v=${version}` : "",
    width ? `w=${width}` : "",
    height ? `h=${height}` : "",
  ].filter(Boolean).join("&");
  const chartUrl = `https://quickchart.io/chart?${extra ? extra + "&" : ""}c=${encodeURIComponent(
    JSON.stringify(chartConfig)
  )}`;

  return new Promise((resolve, reject) => {
    https
      .get(chartUrl, (res) => {
        if (res.statusCode !== 200) {
          res.resume(); // drenar para liberar socket
          return reject(new Error(`QuickChart status ${res.statusCode}`));
        }
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => {
          const b64 = Buffer.concat(chunks).toString("base64");
          resolve(`data:image/png;base64,${b64}`);
        });
      })
      .on("error", reject)
      .setTimeout(15000, function () {
        this.destroy(new Error("QuickChart no respondió en 15 s"));
      });
  });
}


async function resolveChromiumExecutablePath() {
  if (process.platform === "linux") {
    try {
      const bundledPath = await chromium.executablePath();
      if (bundledPath && fs.existsSync(bundledPath)) return bundledPath;
    } catch (err) {
      console.error("No se pudo resolver Chromium empaquetado", err?.message || err);
    }
  }

  const candidates = [
    process.env.PUPPETEER_EXECUTABLE_PATH,
    "/usr/bin/chromium-browser",
    "/usr/bin/chromium",
    "/snap/bin/chromium",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  ].filter(Boolean);

  for (const candidate of candidates) {
    try {
      if (fs.existsSync(candidate)) return candidate;
    } catch {
      // Ignorar rutas inválidas y seguir con candidatos.
    }
  }

  return undefined;
}

function installChromeIfMissing() {
  if (chromeInstallAttempted) return false;
  chromeInstallAttempted = true;

  try {
    fs.mkdirSync(PUPPETEER_CACHE_DIR, { recursive: true });
  } catch (err) {
    console.error("No se pudo crear PUPPETEER_CACHE_DIR", err?.message || err);
  }

  console.log("Intentando instalar Chrome para Puppeteer en runtime...");

  const commands = [
    {
      cmd: process.platform === "win32" ? "npx.cmd" : "npx",
      args: ["--yes", "puppeteer", "browsers", "install", "chrome", "--path", PUPPETEER_CACHE_DIR],
      label: "npx",
    },
    {
      cmd: process.platform === "win32" ? "npm.cmd" : "npm",
      args: ["exec", "--yes", "puppeteer", "browsers", "install", "chrome", "--", "--path", PUPPETEER_CACHE_DIR],
      label: "npm-exec",
    },
  ];

  for (const runner of commands) {
    const result = spawnSync(runner.cmd, runner.args, {
      env: { ...process.env, PUPPETEER_CACHE_DIR },
      stdio: "inherit",
      shell: false,
      timeout: 300000,
    });

    if (result.error) {
      console.error(`Fallo instalando Chrome (${runner.label})`, result.error);
      continue;
    }

    if (result.status === 0) {
      console.log(`Chrome instalado correctamente para Puppeteer (${runner.label}).`);
      return true;
    }

    console.error(`Instalacion de Chrome (${runner.label}) finalizo con codigo ${result.status}`);
  }

  return false;
}

async function tryLaunchBrowserAttempts() {
  const resolvedPath = await resolveChromiumExecutablePath();
  const launchArgs = [
    ...(Array.isArray(chromium.args) ? chromium.args : []),
    "--no-sandbox",
    "--disable-setuid-sandbox",
    "--disable-dev-shm-usage",
    "--disable-gpu",
    "--no-zygote",
    "--single-process",
  ];

  const attempts = [
    { label: "resolved-path", options: { executablePath: resolvedPath } },
    { label: "env-path", options: { executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined } },
    { label: "bundled-browser", options: { executablePath: undefined } },
  ];

  let lastError;

  for (const attempt of attempts) {
    try {
      const browser = await puppeteer.launch({
        headless: chromium.headless ?? true,
        ...attempt.options,
        args: [...new Set(launchArgs)],
        timeout: 90000,
        protocolTimeout: 90000,
      });
      return { browser, lastError: null };
    } catch (err) {
      lastError = err;
      console.error(`Puppeteer launch failed (${attempt.label})`, err?.message || err);
    }
  }

  return { browser: null, lastError };
}

async function launchBrowserWithFallback() {
  const firstTry = await tryLaunchBrowserAttempts();
  if (firstTry.browser) return firstTry.browser;

  if (installChromeIfMissing()) {
    const secondTry = await tryLaunchBrowserAttempts();
    if (secondTry.browser) return secondTry.browser;
    throw secondTry.lastError || new Error("No se pudo iniciar Chromium/Puppeteer tras instalar Chrome");
  }

  throw firstTry.lastError || new Error("No se pudo iniciar Chromium/Puppeteer");
}

function imageBufferToDataUrl(buffer) {
  if (!buffer) return null;
  const b = Buffer.from(buffer);
  let mime = "image/jpeg";
  if (b.length >= 4 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) {
    mime = "image/png";
  } else if (b.length >= 2 && b[0] === 0xff && b[1] === 0xd8) {
    mime = "image/jpeg";
  }
  return `data:${mime};base64,${b.toString("base64")}`;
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

  return "application/octet-stream";
}

function isImageBuffer(buffer) {
  return guessMimeFromBuffer(buffer).startsWith("image/");
}

const esCollator = new Intl.Collator("es", { numeric: true, sensitivity: "base" });

function toSafeText(value) {
  if (value === null || value === undefined) return "";
  return String(value).trim();
}

function getGroupOrder(grupo) {
  const order = Number(grupo?.orden);
  return Number.isFinite(order) ? order : Number.MAX_SAFE_INTEGER;
}

function getGroupName(grupo) {
  const nombre = toSafeText(grupo?.nombre);
  if (nombre) return nombre;
  const order = Number(grupo?.orden);
  if (Number.isFinite(order)) return `Grupo ${order}`;
  return "Sin grupo asignado";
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

/** Espera a que la página esté totalmente renderizada: DOM, fuentes, imágenes y red ociosa */
async function waitFullyRendered(page, { idleMs = 800, totalTimeoutMs = 60000 } = {}) {
  try { await page.waitForNetworkIdle({ idleTime: idleMs, timeout: totalTimeoutMs }); } catch {}
  try {
    await page.evaluate(() => {
      if (document && document.fonts && document.fonts.ready) {
        return document.fonts.ready;
      }
      return null;
    });
  } catch {}
  try {
    await page.evaluate(async () => {
      const imgs = Array.from(document.images || []);
      await Promise.allSettled(
        imgs.map((img) => {
          if (img.complete) return Promise.resolve();
          return new Promise((res) => {
            img.addEventListener("load", () => res(), { once: true });
            img.addEventListener("error", () => res(), { once: true });
          });
        })
      );
    });
  } catch {}
  try { await page.waitForNetworkIdle({ idleTime: idleMs, timeout: totalTimeoutMs }); } catch {}
}

/* =========================
  Listado de reportes
  ========================= */
router.get("/", async (_req, res) => {
  try {
    // Solo evaluaciones TERMINADAS (estadoId = 3 o relación con estado id=3)
    const evaluaciones = await prisma.evaluacion.findMany({
      where: {
        OR: [
          { estadoId: 3 },
          { estado: { id: 3 } }
        ]
      },
      include: { cliente: true, norma: true },
      orderBy: { creadoEn: "desc" },
    });

    const reportes = evaluaciones.map((ev) => ({
      id: ev.id,
      cliente: { nombre: ev.cliente?.nombre ?? "" },
      requisito: { nombre: ev.norma?.titulo ?? "" },
      fecha: ev.creadoEn,
      documentoUrl: `/api/reportes/${ev.id}/descargar`,
    }));

    res.json(reportes);
  } catch (error) {
    console.error("GET /api/reportes", error);
    res.status(500).json({ error: "Error al obtener reportes" });
  }
});

/* =========================
  Descargar PDF del reporte
  ========================= */
router.get("/:id/descargar", async (req, res) => {
  const id = Number(req.params.id);

  try {
    const evaluacion = await prisma.evaluacion.findUnique({
      where: { id },
      include: {
        cliente: true,
        evaluador: true,
        norma: { include: { tipo: true } },
        EvaluacionArticulo: {
          omit: { adjunto: true }, // el documento adjunto no va en el PDF
          include: {
            Articulo: {
              select: {
                id: true,
                numero: true,
                titulo: true,              // 👈 lo necesitamos para la nueva columna
                texto: true,               // 👈 “Ítem” (enunciado)
                modo_verificacion: true,
                contenido_entregable: true,
                referencia: true,
                normaId: true,
              },
            },
            grupo: { select: { id: true, nombre: true, orden: true } },
          },
        },
      },
    });

    if (!evaluacion) return res.status(404).send("Evaluación no encontrada");

    const { cliente, evaluador, norma, EvaluacionArticulo, creadoEn, lugar, encabezado } = evaluacion;
    const fecha = new Date(creadoEn).toLocaleDateString("es-CO", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });

    const esAuditoria = isThreeStateNorm(norma);

    let html;

    if (esAuditoria) {
      // ===== AUDITORÍA (CUMPLE=2, PARCIAL=1, NO_CUMPLE=0; NO_APLICA no cuenta) =====
      const score = { CUMPLE: 2, PARCIAL: 1, NO_CUMPLE: 0 };
      const estadoEtiqueta = (r) =>
        r === "CUMPLE" ? "Cumple" :
        r === "PARCIAL" ? "Cumple parcialmente" :
        r === "NO_CUMPLE" ? "No cumple" :
        r === "NO_APLICA" ? "No aplica" : "Sin revisar";

      const orderedEvaluacionArticulos = [...EvaluacionArticulo].sort((a, b) => {
        const groupOrderDiff = getGroupOrder(a.grupo) - getGroupOrder(b.grupo);
        if (groupOrderDiff !== 0) return groupOrderDiff;

        const groupNameDiff = esCollator.compare(getGroupName(a.grupo), getGroupName(b.grupo));
        if (groupNameDiff !== 0) return groupNameDiff;

        const numeroA = toSafeText(a.Articulo?.numero);
        const numeroB = toSafeText(b.Articulo?.numero);
        const numeroDiff = esCollator.compare(numeroA, numeroB);
        if (numeroDiff !== 0) return numeroDiff;

        const articuloIdA = Number(a.Articulo?.id ?? Number.MAX_SAFE_INTEGER);
        const articuloIdB = Number(b.Articulo?.id ?? Number.MAX_SAFE_INTEGER);
        if (articuloIdA !== articuloIdB) return articuloIdA - articuloIdB;

        return Number(a.id ?? 0) - Number(b.id ?? 0);
      });

      const gruposMap = new Map();

      const evidencias = [];

      for (const ea of orderedEvaluacionArticulos) {
        const r = ea.resultado3 ?? null;
        const nombreGrupo = getGroupName(ea.grupo);
        const groupKey = ea.grupo?.id ? `grupo-${ea.grupo.id}` : "grupo-sin-asignar";
        const numeroArticulo = toSafeText(ea.Articulo?.numero) || toSafeText(ea.Articulo?.id) || toSafeText(ea.id);

        if (!gruposMap.has(groupKey)) {
          gruposMap.set(groupKey, {
            id: groupKey,
            nombre: nombreGrupo,
            orden: getGroupOrder(ea.grupo),
            items: [],
          });
        }

        gruposMap.get(groupKey).items.push({
          numero: numeroArticulo,
          titulo: ea.Articulo?.titulo ?? "",
          item: ea.Articulo?.texto ?? "",
          referencia: ea.Articulo?.referencia ?? "",
          estado: estadoEtiqueta(r),
          estadoClase: { CUMPLE: "cumple", PARCIAL: "parcial", NO_CUMPLE: "nocumple", NO_APLICA: "noaplica" }[r] || "pendiente",
          resultado3: r,
          puntaje: score[r] ?? 0,
          observaciones: ea.observaciones ?? "",
          evidencia: ea.evidencia ?? "",
        });

        if (ea.imagen && isImageBuffer(ea.imagen)) {
          evidencias.push({
            grupo: nombreGrupo,
            numero: numeroArticulo,
            titulo: ea.Articulo?.titulo ?? "",
            dataUrl: imageBufferToDataUrl(ea.imagen),
          });
        }
      }

      const filas = [];
      let totalPosible = 0;
      let totalObtenido = 0;

      const detalleGrupos = Array.from(gruposMap.values()).sort((a, b) => {
        const orderDiff = a.orden - b.orden;
        if (orderDiff !== 0) return orderDiff;
        return esCollator.compare(a.nombre, b.nombre);
      });

      for (const g of detalleGrupos) {
        const aplicables = g.items.filter((it) => it.resultado3 !== "NO_APLICA");
        const posible = aplicables.length * 2;
        const obtenido = aplicables.reduce((acc, it) => acc + (it.puntaje ?? 0), 0);
        const pct = posible ? Math.round((obtenido / posible) * 100) : 0;

        g.pctTexto = posible ? `${pct}% de cumplimiento` : "No aplica";
        // El título del grupo va siempre junto con su primer criterio (nunca queda solo al final de una página)
        g.primero = g.items.slice(0, 1);
        g.resto = g.items.slice(1);
        filas.push({ elemento: g.nombre, posible, obtenido, pct, pctTexto: posible ? `${pct}%` : "No aplica" });
        totalPosible += posible;
        totalObtenido += obtenido;
      }

      const pctFinal = totalPosible
        ? Math.round((totalObtenido / totalPosible) * 100)
        : 0;

      // La gráfica por grupo se dibuja en el HTML del informe (barras), sin servicios externos

      // Auditorías cargadas desde Excel: datos del encabezado y conteo por resultado
      const ETIQUETAS_ENCABEZADO = [
        ["codigo", "Código de auditoría"], ["sede", "Sede"], ["titular", "Titular de la licencia"],
        ["proceso", "Proceso / área"], ["encargadoPR", "Encargado de protección radiológica"],
        ["categoria", "Categoría autorizada"], ["auditor", "Auditor"], ["auditora", "Auditora"],
        ["objetivo", "Objetivo"], ["alcance", "Alcance y límites"],
      ];
      const datosAuditoria = encabezado && typeof encabezado === "object"
        ? ETIQUETAS_ENCABEZADO.filter(([k]) => String(encabezado[k] ?? "").trim())
            .map(([k, etiqueta]) => ({ etiqueta, valor: String(encabezado[k]).trim() }))
        : [];
      const todos = detalleGrupos.flatMap((g) => g.items);
      const conteo = (v) => todos.filter((it) => it.resultado3 === v).length;
      const resumenResultados = [
        { etiqueta: "Cumple", clase: "cumple", n: conteo("CUMPLE") },
        { etiqueta: "Cumple parcialmente", clase: "parcial", n: conteo("PARCIAL") },
        { etiqueta: "No cumple", clase: "nocumple", n: conteo("NO_CUMPLE") },
        { etiqueta: "No aplica", clase: "noaplica", n: conteo("NO_APLICA") },
        { etiqueta: "Sin revisar", clase: "pendiente", n: todos.filter((it) => !it.resultado3).length },
      ].filter((x, i) => i < 3 || x.n > 0); // los tres primeros siempre; "No aplica" y "Sin revisar" solo si hay
      // Barra de distribución: proporción de cada resultado sobre el total de criterios
      for (const r of resumenResultados) {
        r.pct = todos.length ? Math.round((r.n / todos.length) * 1000) / 10 : 0;
      }
      const distribucion = resumenResultados.filter((r) => r.n > 0);
      // Anillo del cumplimiento general (SVG): longitud del trazo sobre la circunferencia
      const CIRC = 2 * Math.PI * 30;
      const anillo = { circ: CIRC.toFixed(1), trazo: ((pctFinal / 100) * CIRC).toFixed(1) };
      // Hallazgos que requieren atención: primero "No cumple", luego "Cumple parcialmente"
      const recortar = (t, n = 120) => (t.length > n ? t.slice(0, n).replace(/\s+\S*$/, "") + "…" : t);
      const hallazgos = ["NO_CUMPLE", "PARCIAL"].flatMap((tipo) =>
        detalleGrupos.flatMap((g) =>
          g.items.filter((it) => it.resultado3 === tipo).map((it) => ({
            numero: it.numero,
            grupo: g.nombre,
            criterio: recortar(toSafeText(it.item) || toSafeText(it.titulo)),
            estado: it.estado,
            estadoClase: it.estadoClase,
          }))
        )
      );

      const templatePath = path.join(TEMPLATES_DIR, "auditoriaCPR.html");
      const source = fs.readFileSync(templatePath, "utf-8");
      const template = handlebars.compile(source);

      html = template({
        titulo: norma?.titulo ?? "Auditoría",
        cliente: cliente?.nombre ?? "",
        clienteNit: cliente?.nit ?? "No especificado",
        clienteDireccion: cliente?.direccion ?? "No especificada",
        lugar: lugar ?? "",
        evaluador: evaluador?.nombre ?? "",
        codigoNorma: norma?.codigo ?? "",
        fecha,
        filas,
        total: { posible: totalPosible, obtenido: totalObtenido, pct: pctFinal },
        logo: LOGO_INFORME,
        detalleGrupos,
        datosAuditoria,
        resumenResultados,
        distribucion,
        anillo,
        hallazgos,
        hallazgosPrimero: hallazgos.slice(0, 1),
        hallazgosResto: hallazgos.slice(1),
        totalCriterios: todos.length,
        evidencias,
        evidenciasCount: evidencias.length,
      });
    } else {
      // ===== Resolución (Sí/No) =====
      const evidencias = [];
      const articulos = EvaluacionArticulo.map((ea, i) => ({
        numero: i + 1,
        titulo: ea.Articulo?.titulo || "",
        // En estos formatos "texto" es el cuerpo del requisito; dejamos evidencia aparte
        texto: ea.Articulo?.texto || "",
        modo_verificacion: ea.Articulo?.modo_verificacion || "",
        contenido_entregable: ea.Articulo?.contenido_entregable || "",
        observaciones: ea.observaciones || "",
        cumple: ea.cumple ? "Sí" : "No",
        evidencia: ea.evidencia || "",
      }));

      for (const ea of EvaluacionArticulo) {
        if (ea.imagen && isImageBuffer(ea.imagen)) {
          evidencias.push({
            numero: ea.Articulo?.numero ?? "",
            titulo: ea.Articulo?.titulo ?? "",
            dataUrl: imageBufferToDataUrl(ea.imagen),
          });
        }
      }

      const total = articulos.length;
      const revisados = total;
      const cumplidos = articulos.filter((a) => a.cumple === "Sí").length;
      const noCumplidos = total - cumplidos;
      const revision = total ? Math.round((revisados / total) * 100) : 0;
      const cumplimiento = revisados
        ? Math.round((cumplidos / revisados) * 100)
        : 0;

      let grafico = "";
      try {
        grafico = await chartToBase64({
          type: "doughnut",
          data: {
            labels: ["Cumplidos", "No cumplidos"],
            datasets: [{ data: [cumplidos, noCumplidos] }],
          },
          options: { plugins: { legend: { display: false } } },
        });
      } catch (chartErr) {
        console.warn("QuickChart no disponible; se genera PDF sin gráfico.", chartErr?.message || chartErr);
      }

      const templateFile = norma?.codigo === "40306" ? "40306.html" : "40234.html";
      const templatePath = path.join(TEMPLATES_DIR, templateFile);
      const source = fs.readFileSync(templatePath, "utf-8");
      const template = handlebars.compile(source);

      html = template({
        cliente: cliente?.nombre ?? "",
        fecha,
        articulos,
        grafico,
        kpis: { total, revision, cumplimiento },
        evidencias,
        evidenciasCount: evidencias.length,
      });
    }

    // ===== Generación del PDF con Puppeteer =====
    let browser;
    try {
      browser = await launchBrowserWithFallback();

      const page = await browser.newPage();
      await page.setViewport({ width: 1280, height: 900 });
      await page.emulateMediaType("screen");

      await page.setContent(html, { waitUntil: "domcontentloaded", timeout: 90000 });
      await waitFullyRendered(page, { idleMs: 800, totalTimeoutMs: 60000 });

      const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
      const pie = [norma?.codigo, cliente?.nombre, fecha].filter(Boolean).map(esc).join(" · ");
      const pdfBuffer = await page.pdf({
        format: "A4",
        printBackground: true,
        displayHeaderFooter: true,
        headerTemplate: "<span></span>",
        footerTemplate: `<div style="width:100%;font-family:Arial,sans-serif;font-size:8px;color:#6b7a90;padding:0 40px;display:flex;justify-content:space-between;">
          <span>Informe de evaluación · ${pie}</span>
          <span>Página <span class="pageNumber"></span> de <span class="totalPages"></span></span></div>`,
        margin: { top: "36px", bottom: "48px", left: "36px", right: "36px" },
      });

      res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="informe-evaluacion-${id}.pdf"`,
      });
      res.send(pdfBuffer);
    } finally {
      if (browser) {
        try { await browser.close(); } catch {}
      }
    }
  } catch (err) {
    console.error("GET /api/reportes/:id/descargar", err);
    res.status(500).send("Error al generar el informe");
  }
});

export default router;
