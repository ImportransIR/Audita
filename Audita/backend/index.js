import express from "express";
import cors from "cors";
import "dotenv/config";
import { prisma } from "./prisma.js";
import { authenticateToken } from "./middlewares/auth.middleware.js";

// Rutas
import asignacionesRoutes from "./routes/asignaciones.route.js";
import dashboardRoutes from "./routes/dashboard.route.js";
import evaluacionRoutes from "./routes/evaluacion.route.js";
import requisitosRoutes from "./routes/requisitos.route.js";
import normaRoutes from "./routes/norma.route.js";
import reportesRoute from "./routes/reportes.route.js";
import auditoriaRoutes from "./routes/auditorias.route.js";
import clientesRoutes from "./routes/clientes.route.js";
import authRoutes from "./routes/auth.route.js";
import usuariosRoutes from "./routes/usuarios.route.js";
import importacionRoutes from "./routes/importacion.route.js";

const app = express();
const PORT = process.env.PORT || 8080;

// --- CORS ---
const allowlist = (process.env.ALLOWED_ORIGINS || "")
  .split(",")
  .map(s => s.trim())
  .filter(Boolean);

app.use(
  cors(
    allowlist.length
      ? { origin: allowlist, credentials: true }
      : {} // si no defines ALLOWED_ORIGINS, permite todo (útil para pruebas)
  )
);

app.use(express.json());

// --- Health & root ---
app.get("/", (_req, res) => {
  res.send("¡Backend Audita funcionando correctamente en Render!");
});
app.get("/health", (_req, res) => res.send("ok"));
app.get("/healthz", (_req, res) => res.send("ok")); // alias

// --- Test DB ---
app.get("/test-db", async (_req, res) => {
  try {
    // Solo confirma la conexión; no expone datos (esta ruta es pública)
    await prisma.$queryRaw`SELECT 1`;
    res.json({ ok: true });
  } catch (error) {
    console.error("Error al conectar con la DB:", error);
    res.status(500).json({ ok: false, error: "Fallo al consultar la base de datos." });
  }
});

// --- Autenticación obligatoria en toda la API ---
// Únicas rutas públicas: el login. (/, /health, /healthz y /test-db están fuera de /api)
const RUTAS_PUBLICAS = new Set(["/auth/login"]);
app.use("/api", (req, res, next) => {
  if (req.method === "OPTIONS" || RUTAS_PUBLICAS.has(req.path)) return next();
  return authenticateToken(req, res, next);
});

// --- Rutas API ---
app.use("/api/asignaciones", asignacionesRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/evaluacion", evaluacionRoutes);
app.use("/api/requisitos", requisitosRoutes);
app.use("/api/normas", normaRoutes);
app.use("/api/reportes", reportesRoute);
app.use("/api/auditorias", auditoriaRoutes);
app.use("/api/clientes", clientesRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/importacion", importacionRoutes);
app.use("/api/seguridad", usuariosRoutes);

// --- Conexión Prisma con reintentos ---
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

// --- Arranque (bind a 0.0.0.0) ---
app.listen(PORT, "0.0.0.0", async () => {
  await connectWithRetry();
  console.log(`Servidor escuchando en http://0.0.0.0:${PORT}`);
});

// --- Cierre ordenado ---
async function shutdown() {
  try {
    await prisma.$disconnect();
  } finally {
    process.exit(0);
  }
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
