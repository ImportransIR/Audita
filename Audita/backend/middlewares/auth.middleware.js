import jwt from "jsonwebtoken";
import { prisma } from "../prisma.js";

// TODO: revisar rename manual de LEX a Audita
const JWT_SECRET = process.env.JWT_SECRET || "lex-dev-secret-change-me";

export function authenticateToken(req, res, next) {
  const auth = req.headers.authorization || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: "No autenticado" });
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    return next();
  } catch (_err) {
    return res.status(401).json({ error: "Token inválido o expirado" });
  }
}

export function authorizeRoles(...roles) {
  const allowed = roles.map((r) => String(r).toLowerCase());

  return async (req, res, next) => {
    try {
      if (!req.user?.id) {
        return res.status(401).json({ error: "No autenticado" });
      }

      const usuario = await prisma.usuario.findUnique({
        where: { id: req.user.id },
        include: { rol: true },
      });

      if (!usuario) {
        return res.status(401).json({ error: "Usuario no encontrado" });
      }

      const rolNombre = String(usuario.rol?.nombre || "").toLowerCase();
      if (!allowed.includes(rolNombre)) {
        return res.status(403).json({ error: "No autorizado" });
      }

      req.authUser = usuario;
      return next();
    } catch (error) {
      console.error("authorizeRoles error:", error);
      return res.status(500).json({ error: "Error validando autorización" });
    }
  };
}
