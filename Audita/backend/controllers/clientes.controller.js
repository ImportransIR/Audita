import { prisma } from "../prisma.js";
import bcrypt from "bcryptjs";

const SALT_ROUNDS = 10;

export const listarClientes = async (req, res) => {
  try {
    const clientes = await prisma.cliente.findMany({
      include: {
        usuarios: {
          select: {
            id: true,
            nombre: true,
            email: true,
            rolId: true,
            rol: {
              select: {
                nombre: true
              }
            }
          }
        },
        UsuarioCliente: {
          include: {
            usuario: {
              select: {
                id: true,
                nombre: true,
                email: true,
                rolId: true,
                rol: { select: { nombre: true } }
              }
            }
          }
        }
      },
      orderBy: { nombre: 'asc' }
    });

    // Mapeamos para normalizar la respuesta (combinando usuarios directos y n-n si existen)
    const respuesta = clientes.map(c => {
      const directos = c.usuarios || [];
      const indirectos = (c.UsuarioCliente || []).map(uc => uc.usuario).filter(Boolean);
      
      // Unir listas y quitar duplicados por ID
      const allUsersMap = new Map();
      [...directos, ...indirectos].forEach(u => allUsersMap.set(u.id, u));
      
      const { UsuarioCliente, ...rest } = c;
      return {
        ...rest,
        usuarios: Array.from(allUsersMap.values())
      };
    });

    res.json(respuesta);
  } catch (error) {
    console.error("Error al listar clientes:", error);
    res.status(500).json({ error: "Error al listar clientes" });
  }
};

export const obtenerCliente = async (req, res) => {
  const { id } = req.params;
  try {
    const cliente = await prisma.cliente.findUnique({
      where: { id: parseInt(id) },
      include: {
        usuarios: {
          select: {
            id: true,
            nombre: true,
            email: true,
            rolId: true,
            rol: {
              select: {
                nombre: true
              }
            }
          }
        }
      }
    });
    if (!cliente) return res.status(404).json({ error: "Cliente no encontrado" });
    res.json(cliente);
  } catch (error) {
    console.error("Error al obtener cliente:", error);
    res.status(500).json({ error: "Error al obtener cliente" });
  }
};

export const crearCliente = async (req, res) => {
  const { nombre, nit, direccion, contactoNombre, contactoEmail, contactoTel, usuario, clave } = req.body;
  
  try {
    const dataCliente = {
      nombre,
      nit,
      direccion,
      contactoNombre,
      contactoEmail,
      contactoTel,
    };

    // Si viene usuario/clave y NO es admin, ignorarlos o dar error si intenta forzar.
    // Asumimos que el middleware de auth ya verificó si es admin para enviar estos campos.
    
    const nuevoCliente = await prisma.$transaction(async (tx) => {
      const cliente = await tx.cliente.create({ data: dataCliente });
      
      if (usuario && clave) {
        const passwordHash = await bcrypt.hash(String(clave), SALT_ROUNDS);
        await tx.usuario.create({
          data: {
            nombre: contactoNombre || nombre,
            email: usuario,
            passwordHash,
            rolId: 3, // Rol 'cliente' según seed.js
            clienteId: cliente.id
          }
        });
      }
      return cliente;
    });

    res.status(201).json(nuevoCliente);
  } catch (error) {
    console.error("Error al crear cliente:", error);
    res.status(500).json({ error: "Error al crear cliente" });
  }
};

export const actualizarCliente = async (req, res) => {
  const { id } = req.params;
  const { nombre, nit, direccion, contactoNombre, contactoEmail, contactoTel, usuario, clave } = req.body;

  try {
    const clienteActualizado = await prisma.$transaction(async (tx) => {
      const cliente = await tx.cliente.update({
        where: { id: parseInt(id) },
        data: {
          nombre,
          nit,
          direccion,
          contactoNombre,
          contactoEmail,
          contactoTel,
        }
      });

      if (usuario) {
        // Buscar si el cliente ya tiene un usuario asociado
        const usuarioExistente = await tx.usuario.findFirst({
            where: { clienteId: parseInt(id) }
        });

        if (usuarioExistente) {
            const updateData = { email: usuario };
          if (clave) {
            updateData.passwordHash = await bcrypt.hash(String(clave), SALT_ROUNDS);
          }
            await tx.usuario.update({
                where: { id: usuarioExistente.id },
                data: updateData
            });
        } else if (clave) {
          const passwordHash = await bcrypt.hash(String(clave), SALT_ROUNDS);
            // Si no existe pero mandaron clave, lo creamos
            await tx.usuario.create({
                data: {
                    nombre: contactoNombre || nombre,
                    email: usuario,
              passwordHash,
                    rolId: 3,
                    clienteId: cliente.id
                }
            });
        }
      }

      return cliente;
    });

    res.json(clienteActualizado);
  } catch (error) {
    console.error("Error al actualizar cliente:", error);
    res.status(500).json({ error: "Error al actualizar cliente" });
  }
};

export const eliminarCliente = async (req, res) => {
  const { id } = req.params;
  try {
    // Eliminación física por ahora (el prompt pide eliminación o desactivación)
    // Para desactivación lógica, se necesitaría un campo 'activo' en el schema.
    await prisma.cliente.delete({ where: { id: parseInt(id) } });
    res.json({ message: "Cliente eliminado correctamente" });
  } catch (error) {
    console.error("Error al eliminar cliente:", error);
    res.status(500).json({ error: "Error al eliminar cliente" });
  }
};
