import bcrypt from "bcryptjs";
import { prisma } from "../prisma.js";

const SALT_ROUNDS = 10;

export async function listarUsuarios(req, res) {
  try {
    const usuarios = await prisma.usuario.findMany({
      where: {
        NOT: {
          email: {
            endsWith: "@lex.local",
          },
        },
      },
      include: { rol: true },
      orderBy: { id: "asc" },
    });

    const data = usuarios.map((u) => ({
      id: u.id,
      nombre: u.nombre,
      email: u.email,
      rolId: u.rolId,
      rol: u.rol?.nombre || "",
      activo: String(u.rol?.nombre || "").toLowerCase() !== "inactivo",
    }));

    res.json(data);
  } catch (error) {
    console.error("GET /api/usuarios", error);
    res.status(500).json({ error: "Error al listar usuarios" });
  }
}

export async function crearUsuario(req, res) {
  try {
    const { nombre, email, password, rolId } = req.body || {};

    if (!nombre || !email || !password || !rolId) {
      return res.status(400).json({ error: "nombre, email, password y rolId son requeridos" });
    }

    const existe = await prisma.usuario.findUnique({ where: { email: String(email).toLowerCase().trim() } });
    if (existe) {
      return res.status(409).json({ error: "Ya existe un usuario con ese email" });
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    const nuevo = await prisma.usuario.create({
      data: {
        nombre,
        email: String(email).toLowerCase().trim(),
        passwordHash,
        rolId: Number(rolId),
      },
      include: { rol: true },
    });

    res.status(201).json({
      id: nuevo.id,
      nombre: nuevo.nombre,
      email: nuevo.email,
      rolId: nuevo.rolId,
      rol: nuevo.rol?.nombre || "",
      activo: String(nuevo.rol?.nombre || "").toLowerCase() !== "inactivo",
    });
  } catch (error) {
    console.error("POST /api/usuarios", error);
    res.status(500).json({ error: "Error al crear usuario" });
  }
}

export async function actualizarUsuario(req, res) {
  try {
    const id = Number(req.params.id);
    const { nombre, email, rolId, password } = req.body || {};

    const existe = await prisma.usuario.findUnique({ where: { id } });
    if (!existe) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    const data = {};
    if (nombre) data.nombre = nombre;
    if (email) data.email = String(email).toLowerCase().trim();
    if (rolId) data.rolId = Number(rolId);
    if (password) data.passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    const actualizado = await prisma.usuario.update({
      where: { id },
      data,
      include: { rol: true },
    });

    res.json({
      id: actualizado.id,
      nombre: actualizado.nombre,
      email: actualizado.email,
      rolId: actualizado.rolId,
      rol: actualizado.rol?.nombre || "",
      activo: String(actualizado.rol?.nombre || "").toLowerCase() !== "inactivo",
    });
  } catch (error) {
    console.error("PUT /api/usuarios/:id", error);
    res.status(500).json({ error: "Error al actualizar usuario" });
  }
}

export async function cambiarEstadoUsuario(req, res) {
  try {
    const id = Number(req.params.id);
    const { activo, rolId } = req.body || {};

    const usuario = await prisma.usuario.findUnique({ where: { id }, include: { rol: true } });
    if (!usuario) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    const rolInactivo = await prisma.rol.findUnique({ where: { nombre: "inactivo" } });

    let targetRolId = usuario.rolId;
    if (activo === false) {
      if (!rolInactivo) {
        return res.status(400).json({ error: "Rol 'inactivo' no configurado" });
      }
      targetRolId = rolInactivo.id;
    }

    if (activo === true) {
      targetRolId = Number(rolId) || usuario.rolId;
      if (rolInactivo && targetRolId === rolInactivo.id) {
        targetRolId = 3;
      }
    }

    const updated = await prisma.usuario.update({
      where: { id },
      data: { rolId: targetRolId },
      include: { rol: true },
    });

    res.json({
      id: updated.id,
      activo: String(updated.rol?.nombre || "").toLowerCase() !== "inactivo",
      rol: updated.rol?.nombre || "",
      rolId: updated.rolId,
    });
  } catch (error) {
    console.error("PATCH /api/usuarios/:id/estado", error);
    res.status(500).json({ error: "Error al cambiar estado del usuario" });
  }
}

export async function listarRoles(req, res) {
  try {
    const roles = await prisma.rol.findMany({ orderBy: { id: "asc" } });
    res.json(roles);
  } catch (error) {
    console.error("GET /api/usuarios/roles", error);
    res.status(500).json({ error: "Error al listar roles" });
  }
}
