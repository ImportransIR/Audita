const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("¡Backend funcionando correctamente desde Railway!");
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});

app.get("/healthz", (req, res) => {
  res.send("OK");
});

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

app.get("/test-db", async (req, res) => {
  try {
    const cliente = await prisma.cliente.findFirst();
    if (cliente) {
      res.json({ ok: true, cliente });
    } else {
      res.json({ ok: true, message: "No hay clientes en la base de datos." });
    }
  } catch (error) {
    console.error("Error al conectar con la DB:", error);
    res.status(500).json({ ok: false, error: "Fallo al consultar la base de datos." });
  }
});

