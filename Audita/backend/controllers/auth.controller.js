import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "../prisma.js";

// TODO: revisar rename manual de LEX a Audita
const JWT_SECRET = process.env.JWT_SECRET || "lex-dev-secret-change-me";
const JWT_EXPIRES = process.env.JWT_EXPIRES || "8h";
const SALT_ROUNDS = 10;

async function validarPasswordYMigrarSiLegacy(usuario, passwordIngresada) {
  const hashGuardado = String(usuario.passwordHash || "");

  try {
    const okBcrypt = await bcrypt.compare(passwordIngresada, hashGuardado);
    if (okBcrypt) return true;
  } catch {
    // Si el hash no tiene formato bcrypt, hacemos fallback legacy abajo.
  }

  // Compatibilidad legacy: cuentas antiguas guardadas en texto plano.
  if (passwordIngresada === hashGuardado) {
    const nuevoHash = await bcrypt.hash(passwordIngresada, SALT_ROUNDS);
    await prisma.usuario.update({
      where: { id: usuario.id },
      data: { passwordHash: nuevoHash },
    });
    return true;
  }

  return false;
}

export async function login(req, res) {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({ error: "Email y contraseña son requeridos" });
    }

    const usuario = await prisma.usuario.findUnique({
      // TODO: bloquear login de cuentas legacy @lex.local cuando se confirme plan de migracion.
      where: { email: String(email).toLowerCase().trim() },
      include: { rol: true },
    });

    if (!usuario) {
      return res.status(401).json({ error: "Credenciales inválidas" });
    }

    const ok = await validarPasswordYMigrarSiLegacy(usuario, password);
    if (!ok) {
      return res.status(401).json({ error: "Credenciales inválidas" });
    }

    const rolNombre = String(usuario.rol?.nombre || "").toLowerCase();
    if (rolNombre === "inactivo") {
      return res.status(403).json({ error: "Usuario desactivado" });
    }

    const token = jwt.sign(
      {
        id: usuario.id,
        email: usuario.email,
        rol: usuario.rol?.nombre || "",
      },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES }
    );

    return res.json({
      token,
      user: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol?.nombre || "",
        rolId: usuario.rolId,
      },
    });
  } catch (error) {
    console.error("POST /api/auth/login", error);
    return res.status(500).json({ error: "Error al iniciar sesión" });
  }
}

export async function me(req, res) {
  try {
    const usuario = await prisma.usuario.findUnique({
      where: { id: req.user.id },
      include: { rol: true },
    });

    if (!usuario) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    return res.json({
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol?.nombre || "",
      rolId: usuario.rolId,
    });
  } catch (error) {
    console.error("GET /api/auth/me", error);
    return res.status(500).json({ error: "Error obteniendo perfil" });
  }
}
