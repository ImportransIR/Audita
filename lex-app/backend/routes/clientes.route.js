import express from "express";
import { listarClientes, obtenerCliente, crearCliente, actualizarCliente, eliminarCliente } from "../controllers/clientes.controller.js";

const router = express.Router();

// Middleware de simulación de rol (por ahora devuelve si es admin desde header para pruebas)
const isAdmin = (req, res, next) => {
  // En un sistema real, sacar de token JWT
  const role = req.get('x-user-role') || 'admin'; 
  if (role !== 'admin') {
    // Si intentan modificar la sección de seguridad, bloquear
    if (req.body.usuario || req.body.clave) {
        return res.status(403).json({ error: "No tienes permiso para modificar seguridad" });
    }
  }
  next();
};

router.get("/", listarClientes);
router.get("/:id", obtenerCliente);
router.post("/", isAdmin, crearCliente);
router.put("/:id", isAdmin, actualizarCliente);
router.delete("/:id", isAdmin, eliminarCliente);

export default router;
