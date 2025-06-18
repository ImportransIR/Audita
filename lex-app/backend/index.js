import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";

// IMPORTS DE TUS RUTAS (AJUSTA las rutas si están en otra carpeta)
import asignacionesRoutes from "../backend/routes/asignaciones.route.js";
import dashboardRoutes from "./routes/dashboard.route.js";
import evaluacionRoutes from "./routes/evaluacion.route.js";
import requisitosRoutes from "./routes/requisitos.route.js";
import normaRoutes from "./routes/norma.route.js";
import reportesRoute from "./routes/reportes.route.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("¡Backend funcionando correctamente desde Railway!");
});

app.get("/healthz", (req, res) => {
  res.send("OK");
});

const prisma = new PrismaClient();

app.get("/test-db", async (req, res) => {
  try {a
    const cliente = await prisma.cliente.findFirst();
    if (cliente) {
      res.json({ ok: true, cliente });
    } else {
      res.json({ ok: true, message: "No hay clientes en la base de datos." });
    }
  } catch (error) {
    console.error("Error al conectar con la DB:", error);
    res.status(500).json({ ok: false, error: "Fallo al consultar la base de datos." });
  }
});


app.use("/api/asignaciones", asignacionesRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/evaluacion", evaluacionRoutes);
app.use("/api/requisitos", requisitosRoutes);
app.use("/api/normas", normaRoutes);
app.use("/api/reportes", reportesRoute);

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});


