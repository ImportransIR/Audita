// Copia los datos de producción a la base local de desarrollo.
// - Producción se abre en una transacción READ ONLY: no se modifica nada allá.
// - La base local debe estar encendida (npm start) y con las migraciones aplicadas
//   (en backend: npx prisma migrate deploy).
// - Borra y reemplaza los datos locales.
// Lee PROD_DATABASE_URL (o, si no existe, DATABASE_URL) de backend/.env.
// Uso: npm run copiar-prod
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const here = path.dirname(fileURLToPath(import.meta.url));
const LOCAL_URL = "postgresql://audita:audita_dev@localhost:54330/audita_dev";

function leerEnv(file) {
  const out = {};
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!m) continue;
    out[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
  return out;
}

const env = leerEnv(path.resolve(here, "../../backend/.env"));
const PROD_URL = env.PROD_DATABASE_URL || env.DATABASE_URL;
if (!PROD_URL || PROD_URL.includes("localhost")) {
  console.error("No encontré la URL de producción (PROD_DATABASE_URL) en backend/.env");
  process.exit(1);
}

const prod = new pg.Client({ connectionString: PROD_URL });
const local = new pg.Client({ connectionString: LOCAL_URL });
await prod.connect();
await local.connect();

const q = (name) => `"${name.replace(/"/g, '""')}"`;

try {
  await prod.query("BEGIN TRANSACTION ISOLATION LEVEL REPEATABLE READ READ ONLY");

  const { rows: tablas } = await local.query(`
    SELECT table_name FROM information_schema.tables
    WHERE table_schema = 'public' AND table_type = 'BASE TABLE'
      AND table_name <> '_prisma_migrations'
    ORDER BY table_name`);

  await local.query("BEGIN");
  await local.query("SET session_replication_role = replica"); // desactiva FKs durante la carga
  await local.query(`TRUNCATE ${tablas.map((t) => q(t.table_name)).join(", ")} RESTART IDENTITY CASCADE`);

  for (const { table_name: t } of tablas) {
    const { rows: cols } = await local.query(
      `SELECT column_name FROM information_schema.columns
       WHERE table_schema='public' AND table_name=$1 ORDER BY ordinal_position`, [t]);
    const names = cols.map((c) => c.column_name);
    const { rows } = await prod.query(`SELECT ${names.map(q).join(", ")} FROM ${q(t)}`);

    const LOTE = 200;
    for (let i = 0; i < rows.length; i += LOTE) {
      const lote = rows.slice(i, i + LOTE);
      const valores = [];
      const tuplas = lote.map((r, ri) =>
        "(" + names.map((n, ci) => { valores.push(r[n]); return `$${ri * names.length + ci + 1}`; }).join(", ") + ")");
      await local.query(`INSERT INTO ${q(t)} (${names.map(q).join(", ")}) VALUES ${tuplas.join(", ")}`, valores);
    }
    console.log(`${t.padEnd(22)} ${rows.length} filas`);
  }

  // Ajusta los contadores autoincrementales al máximo id copiado
  const { rows: seqs } = await local.query(`
    SELECT c.table_name, c.column_name, pg_get_serial_sequence(format('%I', c.table_name), c.column_name) AS seq
    FROM information_schema.columns c
    WHERE c.table_schema='public' AND c.column_default LIKE 'nextval%'`);
  for (const s of seqs) {
    if (!s.seq) continue;
    await local.query(
      `SELECT setval($1, COALESCE((SELECT MAX(${q(s.column_name)}) FROM ${q(s.table_name)}), 0) + 1, false)`, [s.seq]);
  }

  await local.query("COMMIT");
  await prod.query("ROLLBACK");
  console.log("Copia terminada.");
} catch (e) {
  try { await local.query("ROLLBACK"); } catch {}
  try { await prod.query("ROLLBACK"); } catch {}
  console.error("Error copiando:", e.message);
  process.exitCode = 1;
} finally {
  await prod.end();
  await local.end();
}
