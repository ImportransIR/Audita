import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import fs from "fs";
import path from "path";
import puppeteer from "puppeteer";
import handlebars from "handlebars";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = Router();
const prisma = new PrismaClient();

/**
 * GET /api/reportes
 * Devuelve evaluaciones 100% finalizadas (todos sus artículos con estadoid = 3)
 */
router.get("/", async (req, res) => {
  try {
    const evaluaciones = await prisma.evaluacion.findMany({
      include: {
        cliente: { select: { nombre: true } },
        norma: { select: { titulo: true, codigo: true } },
        EvaluacionArticulo: { select: { estadoid: true } },
      },
      orderBy: {
        creadoEn: "desc",
      },
    });

    const reportes = evaluaciones
      .filter(
        (ev) =>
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

/**
 * GET /api/reportes/:id/descargar
 * Genera PDF del reporte de una evaluación específica
 */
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
                texto: true,
                modo_verificacion: true,
                contenido_entregable: true,
              },
            },
          },
        },
      },
    });

    if (!evaluacion) {
      return res.status(404).send("Evaluación no encontrada");
    }

    const { cliente, norma, EvaluacionArticulo } = evaluacion;
    const fecha = new Date().toLocaleDateString("es-CO", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const codigoNorma = norma.codigo || norma.titulo;
    let templateFile = "40234.html";

    if (!codigoNorma.includes("40234")) {
      return res
        .status(400)
        .send("Tipo de resolución no soportado aún. Solo 40234 disponible.");
    }

    // ✅ Ruta absoluta y segura a la imagen
    const imagePath = path.join(__dirname, "../assets/calculo.jpg");

    if (!fs.existsSync(imagePath)) {
      console.error("❌ Imagen no encontrada en:", imagePath);
      return res.status(500).send("Imagen no encontrada");
    }

    // ✅ Convertir imagen a base64
    const imageBase64 = fs.readFileSync(imagePath).toString("base64");
    const imageDataUri = `data:image/jpeg;base64,${imageBase64}`;

    // ✅ Armar los artículos con las claves correctas
    const articulos = EvaluacionArticulo.map((ea, index) => ({
      numero: index + 1,
      titulo: ea.Articulo?.titulo || "",
      contenido_entregable: ea.Articulo?.contenido_entregable || "",
      observaciones: ea.observaciones || "",
      cumple: ea.cumple ? "Sí" : "No",
    }));

    // ✅ Compilar plantilla HTML con Handlebars
    const templatePath = path.join(process.cwd(), "templates", templateFile);
    const source = fs.readFileSync(templatePath, "utf-8");
    const template = handlebars.compile(source);

    const html = template({
      cliente: cliente.nombre,
      fecha,
      articulos,
      imagen: imageDataUri,
    });

    // ✅ Generar PDF con Puppeteer
    const browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle0" });
    await page.emulateMediaType("screen");

    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
      margin: {
        top: "40px",
        bottom: "40px",
        left: "40px",
        right: "40px",
      },
    });

    await browser.close();

    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="informe-evaluacion-${id}.pdf"`,
    });

    res.send(pdfBuffer);
  } catch (error) {
    console.error("Error al generar PDF:", error.message);
    res.status(500).send("Error al generar el informe");
  }
});

export default router;
