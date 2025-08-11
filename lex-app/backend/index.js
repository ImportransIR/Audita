import express from "express";
import cors from "cors";
import 'dotenv/config';                // 👈 asegúrate de cargar .env al inicio

// IMPORTA EL SINGLETON (no crees un PrismaClient aquí)
import { prisma } from "./prisma.js";

// IMPORTS DE TUS RUTAS
import asignacionesRoutes from "./routes/asignaciones.route.js";
import dashboardRoutes from "./routes/dashboard.route.js";
import evaluacionRoutes from "./routes/evaluacion.route.js";
import requisitosRoutes from "./routes/requisitos.route.js";
import normaRoutes from "./routes/norma.route.js";
import reportesRoute from "./routes/reportes.route.js";
import auditoriaRoutes from "./routes/auditorias.route.js";

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.send("¡Backend funcionando correctamente desde Railway!");
});

app.get("/healthz", (_req, res) => {
  res.send("OK");
});

// test rápido de DB usando el singleton
app.get("/test-db", async (_req, res) => {
  try {
    const cliente = await prisma.cliente.findFirst();
    res.json({ ok: true, cliente: cliente ?? null });
  } catch (error) {
    console.error("Error al conectar con la DB:", error);
    res.status(500).json({ ok: false, error: "Fallo al consultar la base de datos." });
  }
});

// monta rutas
app.use("/api/asignaciones", asignacionesRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/evaluacion", evaluacionRoutes);
app.use("/api/requisitos", requisitosRoutes);
app.use("/api/normas", normaRoutes);
app.use("/api/reportes", reportesRoute);
app.use("/api/auditorias", auditoriaRoutes);

// 🔁 Conexión con reintentos (Neon a veces “despierta”)
async function connectWithRetry(retries = 6, delay = 2000) {
  for (let i = 1; i <= retries; i++) {
    try {
      await prisma.$connect();
      console.log("✅ Prisma conectado");
      return;
    } catch (err) {
      console.error(`⏳ Prisma connect intento ${i} falló:`, err.code || err.message);
      await new Promise(r => setTimeout(r, delay));
    }
  }
  console.error("❌ No se pudo conectar a la BD.");
  process.exit(1);
}

app.listen(PORT, async () => {
  await connectWithRetry();
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});

// cierre ordenado
process.on("SIGINT", async () => {
  await prisma.$disconnect();
  process.exit(0);
});
