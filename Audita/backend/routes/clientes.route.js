import express from "express";
import { listarClientes, obtenerCliente, crearCliente, actualizarCliente, eliminarCliente } from "../controllers/clientes.controller.js";
import { authenticateToken } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Middleware de simulación de rol (por ahora devuelve si es admin desde header para pruebas)
const isAdmin = (req, res, next) => {
  const role = String(req.user?.rol || '').toLowerCase();
  if (role !== 'admin') {
    // Si intentan modificar la sección de seguridad, bloquear
    if (req.body.usuario || req.body.clave) {
        return res.status(403).json({ error: "No tienes permiso para modificar seguridad" });
    }
  }
  next();
};

router.use(authenticateToken);
router.get("/", listarClientes);
router.get("/:id", obtenerCliente);
router.post("/", isAdmin, crearCliente);
router.put("/:id", isAdmin, actualizarCliente);
router.delete("/:id", isAdmin, eliminarCliente);

export default router;
