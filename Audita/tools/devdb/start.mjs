// Levanta una base PostgreSQL 17 local para desarrollo (solo en este equipo).
// Uso: npm start   (dejar la terminal abierta; Ctrl+C para apagarla)
// Conexión: postgresql://audita:audita_dev@localhost:54330/audita_dev
import EmbeddedPostgres from "embedded-postgres";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(here, "data");
const PORT = 54330;
const DB = "audita_dev";

const pg = new EmbeddedPostgres({
  databaseDir: dataDir,
  user: "audita",
  password: "audita_dev",
  port: PORT,
  persistent: true,
  // UTF-8 como en Neon (sin esto Windows usa WIN1252 y fallan caracteres especiales)
  initdbFlags: ["--encoding=UTF8", "--locale=C"],
});

const nueva = !fs.existsSync(path.join(dataDir, "PG_VERSION"));
if (nueva) {
  console.log("Creando base local por primera vez en", dataDir);
  await pg.initialise();
}
await pg.start();
if (nueva) await pg.createDatabase(DB);

console.log(`LISTA postgresql://audita:audita_dev@localhost:${PORT}/${DB}`);

let apagando = false;
const stop = async () => {
  if (apagando) return;
  apagando = true;
  try { await pg.stop(); } finally { process.exit(0); }
};
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
setInterval(() => {}, 1 << 30);
