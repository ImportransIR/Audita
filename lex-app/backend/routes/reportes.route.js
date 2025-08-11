// backend/routes/reportes.route.js
import { Router } from "express";
import https from "https";
import fs from "fs";
import path from "path";
import puppeteer from "puppeteer";
import handlebars from "handlebars";
import { prisma } from "../prisma.js";

const router = Router();

/** Pequeño helper para generar un gráfico con quickchart y retornarlo en base64 */
function chartToBase64(chartConfig) {
  const chartUrl = `https://quickchart.io/chart?c=${encodeURIComponent(
    JSON.stringify(chartConfig)
  )}`;

  return new Promise((resolve, reject) => {
    https
      .get(chartUrl, (res) => {
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => {
          const b64 = Buffer.concat(chunks).toString("base64");
          resolve(`data:image/png;base64,${b64}`);
        });
      })
      .on("error", reject);
  });
}

/* =========================
   Listado de reportes
   ========================= */
router.get("/", async (_req, res) => {
  try {
    // Tomamos solo evaluaciones TERMINADAS (estadoId = 3)
    const evaluaciones = await prisma.evaluacion.findMany({
      where: { estadoId: 3 },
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
        norma: { include: { tipo: true } },
        EvaluacionArticulo: {
          include: {
            Articulo: {
              select: {
                id: true,
                numero: true,
                titulo: true,
                texto: true,
                modo_verificacion: true,
                contenido_entregable: true,
                normaId: true,
              },
            },
            grupo: { select: { id: true, nombre: true, orden: true } },
          },
        },
      },
    });

    if (!evaluacion) return res.status(404).send("Evaluación no encontrada");

    const { cliente, norma, EvaluacionArticulo } = evaluacion;
    const fecha = new Date().toLocaleDateString("es-CO", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    // ¿Es auditoría?
    const esAuditoria =
      norma?.tipo?.nombre === "Auditoría" || norma?.tipoId === 3;

    let html;

    if (esAuditoria) {
      // ===================== AUDITORÍA (resultado3: CUMPLE=2, PARCIAL=1, NO_CUMPLE=0) =====================
      const score = { CUMPLE: 2, PARCIAL: 1, NO_CUMPLE: 0 };

      // Agrupación por grupo + detalle final
      const gruposMap = new Map(); // key: orden (o 999), value: { nombre, items:[...] }
      const detalleFilas = []; // tabla detallada final

      for (const ea of EvaluacionArticulo) {
        const r = ea.resultado3 ?? null;
        const key = ea.grupo?.orden ?? 999;
        const nombreGrupo =
          ea.grupo?.nombre ??
          (ea.grupo?.orden ? `Grupo ${ea.grupo.orden}` : "Sin grupo");

        if (!gruposMap.has(key)) {
          gruposMap.set(key, { nombre: nombreGrupo, items: [] });
        }
        gruposMap.get(key).items.push({
          numero: ea.Articulo?.numero ?? "",
          titulo: ea.Articulo?.titulo ?? "",
          resultado3: r,
          puntaje: score[r] ?? 0,
          observaciones: ea.observaciones ?? "",
        });

        detalleFilas.push({
          grupo: nombreGrupo,
          numero: ea.Articulo?.numero ?? "",
          item: ea.Articulo?.titulo ?? "",
          estado:
            r === "CUMPLE"
              ? "Cumple"
              : r === "PARCIAL"
              ? "Cumple parcialmente"
              : "No cumple",
          observaciones: ea.observaciones ?? "",
        });
      }

      // Tabla de resultados por grupo
      const filas = [];
      let totalPosible = 0;
      let totalObtenido = 0;

      const claves = Array.from(gruposMap.keys()).sort((a, b) => a - b);
      for (const k of claves) {
        const g = gruposMap.get(k);
        const posible = g.items.length * 2; // cada ítem vale 2
        const obtenido = g.items.reduce((acc, it) => acc + (it.puntaje ?? 0), 0);
        const pct = posible ? Math.round((obtenido / posible) * 100) : 0;

        filas.push({ elemento: g.nombre, posible, obtenido, pct });
        totalPosible += posible;
        totalObtenido += obtenido;
      }

      const pctFinal = totalPosible
        ? Math.round((totalObtenido / totalPosible) * 100)
        : 0;

      // Gráfico de barras horizontal con % por grupo
      const graficoBarras = await chartToBase64({
        type: "bar",
        data: {
          labels: filas.map((f) => f.elemento),
          datasets: [
            {
              label: "% de cumplimiento",
              data: filas.map((f) => f.pct),
            },
          ],
        },
        options: {
          indexAxis: "y",
          plugins: { legend: { display: false } },
          scales: {
            x: { suggestedMin: 0, suggestedMax: 100, ticks: { stepSize: 10 } },
          },
          layout: { padding: 8 },
        },
      });

      const templatePath = path.join(
        process.cwd(),
        "templates",
        "auditoriaCPR.html"
      );
      const source = fs.readFileSync(templatePath, "utf-8");
      const template = handlebars.compile(source);

      html = template({
        titulo: norma?.titulo ?? "Auditoría",
        cliente: cliente?.nombre ?? "",
        fecha,
        filas, // [{elemento, posible, obtenido, pct}]
        total: { posible: totalPosible, obtenido: totalObtenido, pct: pctFinal },
        graficoBarras,
        detalle: detalleFilas.sort(
          (a, b) =>
            a.grupo.localeCompare(b.grupo, "es", { sensitivity: "base" }) ||
            String(a.numero).localeCompare(String(b.numero), "es", {
              numeric: true,
            })
        ),
      });
    } else {
      // ===================== RAMA RESOLUCIÓN / SÍ-NO =====================
      const articulos = EvaluacionArticulo.map((ea, i) => ({
        numero: i + 1,
        titulo: ea.Articulo?.titulo || "",
        texto: ea.Articulo?.texto || "",
        modo_verificacion: ea.Articulo?.modo_verificacion || "",
        contenido_entregable: ea.Articulo?.contenido_entregable || "",
        observaciones: ea.observaciones || "",
        cumple: ea.cumple ? "Sí" : "No",
      }));

      const total = articulos.length;
      const revisados = total;
      const cumplidos = articulos.filter((a) => a.cumple === "Sí").length;
      const noCumplidos = total - cumplidos;
      const revision = total ? Math.round((revisados / total) * 100) : 0;
      const cumplimiento = revisados
        ? Math.round((cumplidos / revisados) * 100)
        : 0;

      const grafico = await chartToBase64({
        type: "doughnut",
        data: {
          labels: ["Cumplidos", "No cumplidos"],
          datasets: [{ data: [cumplidos, noCumplidos] }],
        },
        options: { plugins: { legend: { display: false } } },
      });

      const templateFile = norma?.codigo === "40306" ? "40306.html" : "40234.html";
      const templatePath = path.join(process.cwd(), "templates", templateFile);
      const source = fs.readFileSync(templatePath, "utf-8");
      const template = handlebars.compile(source);

      html = template({
        cliente: cliente?.nombre ?? "",
        fecha,
        articulos,
        grafico,
        kpis: { total, revision, cumplimiento },
      });
    }

    // Generación del PDF
    const browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox"],
    });
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle0" });

    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
      margin: { top: "40px", bottom: "40px", left: "40px", right: "40px" },
    });

    await browser.close();
    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="informe-evaluacion-${id}.pdf"`,
    });
    res.send(pdfBuffer);
  } catch (err) {
    console.error("GET /api/reportes/:id/descargar", err);
    res.status(500).send("Error al generar el informe");
  }
});

export default router;
