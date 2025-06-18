import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import fs from "fs";
import path from "path";
import https from "https";
import { fileURLToPath } from "url";
import puppeteer from "puppeteer";
import handlebars from "handlebars";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = Router();
const prisma = new PrismaClient();

// 🔹 Ruta 1: Devuelve reportes 100% finalizados
router.get("/", async (req, res) => {
  try {
    const evaluaciones = await prisma.evaluacion.findMany({
      include: {
        cliente: { select: { nombre: true } },
        norma: { select: { titulo: true, codigo: true } },
        EvaluacionArticulo: { select: { estadoid: true } },
      },
      orderBy: { creadoEn: "desc" },
    });

    const reportes = evaluaciones
      .filter((ev) =>
        ev.EvaluacionArticulo.length > 0 &&
        ev.EvaluacionArticulo.every((art) => art.estadoid === 3)
      )
      .map((ev) => ({
        id: ev.id,
        cliente: { nombre: ev.cliente.nombre },
        requisito: { nombre: ev.norma.titulo },
        fecha: ev.creadoEn,
        documentoUrl: `/api/reportes/${ev.id}/descargar`,
      }));

    res.json(reportes);
  } catch (error) {
    console.error("Error al obtener reportes:", error.message);
    res.status(500).json({ error: "Error al obtener reportes" });
  }
});

// 🔹 Función: genera gráfico tipo donut como base64
async function obtenerGraficoDonutBase64(cumplidos, noCumplidos) {
  const chartUrl = `https://quickchart.io/chart?c=${encodeURIComponent(JSON.stringify({
    type: "doughnut",
    data: {
      labels: ["Cumplidos", "No Cumplidos"],
      datasets: [{
        data: [cumplidos, noCumplidos],
        backgroundColor: ["#43a047", "#f44236"]
      }]
    },
    options: { plugins: { legend: { display: false } } }
  }))}`;

  return new Promise((resolve, reject) => {
    https.get(chartUrl, (res) => {
      const data = [];
      res.on("data", chunk => data.push(chunk));
      res.on("end", () => {
        const base64 = Buffer.concat(data).toString("base64");
        resolve(`data:image/png;base64,${base64}`);
      });
    }).on("error", reject);
  });
}

// 🔹 Ruta 2: Genera PDF del reporte
router.get("/:id/descargar", async (req, res) => {
  const id = Number(req.params.id);
  try {
    const evaluacion = await prisma.evaluacion.findUnique({
      where: { id },
      include: {
        cliente: { select: { nombre: true } },
        norma: { select: { titulo: true, codigo: true } },
        EvaluacionArticulo: {
          include: {
            Articulo: {
              select: {
                titulo: true,
                contenido_entregable: true
              }
            }
          }
        }
      }
    });

    if (!evaluacion) return res.status(404).send("Evaluación no encontrada");

    const { cliente, norma, EvaluacionArticulo } = evaluacion;
    const fecha = new Date().toLocaleDateString("es-CO", {
      year: "numeric", month: "long", day: "numeric"
    });

    // Imagen de categoría de fuentes
    const imagePath = path.join(__dirname, "../assets/calculo.jpg");
    const imageBase64 = fs.existsSync(imagePath)
      ? fs.readFileSync(imagePath).toString("base64")
      : "";
    const imageDataUri = `data:image/jpeg;base64,${imageBase64}`;

    const articulos = EvaluacionArticulo.map((ea, index) => ({
      numero: index + 1,
      titulo: ea.Articulo?.titulo || "",
      contenido_entregable: ea.Articulo?.contenido_entregable || "",
      observaciones: ea.observaciones || "",
      cumple: ea.cumple ? "Sí" : "No"
    }));

    const total = articulos.length;
    const revisados = total;
    const cumplidos = articulos.filter(a => a.cumple === "Sí").length;
    const noCumplidos = articulos.filter(a => a.cumple === "No").length;
    const revision = total ? Math.round((revisados / total) * 100) : 0;
    const cumplimiento = revisados ? Math.round((cumplidos / revisados) * 100) : 0;

    const grafico = await obtenerGraficoDonutBase64(cumplidos, noCumplidos);

    const templatePath = path.join(process.cwd(), "templates", "40234.html");
    const source = fs.readFileSync(templatePath, "utf-8");
    const template = handlebars.compile(source);

    const html = template({
      cliente: cliente.nombre,
      fecha,
      articulos,
      imagen: imageDataUri,
      grafico,
      kpis: { total, revision, cumplimiento }
    });

    const browser = await puppeteer.launch({ headless: true, args: ["--no-sandbox"] });
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle0" });

    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
      margin: { top: "40px", bottom: "40px", left: "40px", right: "40px" }
    });

    await browser.close();
    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="informe-evaluacion-${id}.pdf"`
    });
    res.send(pdfBuffer);

  } catch (error) {
    console.error("Error al generar PDF:", error.message);
    res.status(500).send("Error al generar el informe");
  }
});

export default router;
