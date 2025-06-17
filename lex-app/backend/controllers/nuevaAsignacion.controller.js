// controllers/nuevaAsignacion.controller.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.crearAsignacion = async (req, res) => {
  try {
    const { clienteId, requisitoId, evaluadorId, lugar, fecha } = req.body;

    if (!clienteId || !requisitoId || !evaluadorId || !lugar || !fecha) {
      return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }

    const asignacion = await prisma.asignacion.create({
      data: {
        clienteId: Number(clienteId),
        requisitoId: Number(requisitoId),
        evaluadorId: Number(evaluadorId),
        lugar,
        fecha: new Date(fecha)
      }
    });

    res.status(201).json({ id: asignacion.id });
  } catch (err) {
    console.error('[Error crear asignación]', err);
    res.status(500).json({ error: 'Error al crear la asignación' });
  }
};
