// Cifra (bcrypt) las contraseñas de usuarios que quedaron guardadas en texto plano.
// La contraseña de cada usuario NO cambia: solo se guarda cifrada.
// Debe ejecutarse ANTES de desplegar la versión que elimina el login legacy en texto plano.
//
// Uso (desde Audita/backend):
//   node scripts/cifrar-contrasenas.mjs            -> solo muestra cuántas hay (no modifica)
//   node scripts/cifrar-contrasenas.mjs --aplicar  -> las cifra
// Usa la base de DATABASE_URL.
import "dotenv/config";
import bcrypt from "bcryptjs";
import { prisma } from "../prisma.js";

const aplicar = process.argv.includes("--aplicar");
const esBcrypt = (h) => /^\$2[aby]\$\d{2}\$/.test(String(h || ""));

const usuarios = await prisma.usuario.findMany({ select: { id: true, email: true, passwordHash: true } });
const pendientes = usuarios.filter((u) => !esBcrypt(u.passwordHash));

console.log(`Base: ${new URL(process.env.DATABASE_URL).hostname}`);
console.log(`Usuarios: ${usuarios.length} · sin cifrar: ${pendientes.length}`);
for (const u of pendientes) console.log(`  - id ${u.id} ${u.email}`);

if (!aplicar) {
  console.log(pendientes.length ? "Modo revisión: agrega --aplicar para cifrarlas." : "Nada que hacer.");
} else {
  for (const u of pendientes) {
    const hash = await bcrypt.hash(String(u.passwordHash || ""), 10);
    await prisma.usuario.update({ where: { id: u.id }, data: { passwordHash: hash } });
  }
  console.log(`Cifradas: ${pendientes.length}`);
}
await prisma.$disconnect();
