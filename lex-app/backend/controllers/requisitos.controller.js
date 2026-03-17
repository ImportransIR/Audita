import { prisma } from '../prisma.js';

// Lista de requisitos para la tabla principal
export async function obtenerRequisitos(req, res) {
  try {
    const normas = await prisma.norma.findMany({
      include: {
        tipo: {
          select: {
            id: true,
            nombre: true
          }
        },
        // Evitamos select all porque en algunos entornos la columna
        // Articulo.grupoNormaId no existe todavia en la DB.
        articulos: {
          select: {
            id: true,
            titulo: true
          }
        }
      }
    });

    const requisitos = normas.map(norma => ({
      id: norma.id,
      tipo: norma.tipo?.nombre || 'Sin tipo',
      codigo: norma.codigo,
      parametros: norma.articulos?.map(a => a.titulo).join(', ') || '-',
      descripcion: norma.descripcion || '-',
      cantidad: norma.articulos?.length || 0,
    }));

    res.json(requisitos);
  } catch (error) {
    console.error('Error en obtenerRequisitos:', error);
    res.status(500).json({ error: 'Error al obtener requisitos' });
  }
}

// Resumen para el donut y el KPI
export async function obtenerResumenRequisitos(req, res) {
  try {
    const tipos = await prisma.tipoRequisito.findMany({
      include: {
        normas: true
      }
    });

    const detalleTipos = tipos.map(tipo => ({
      nombre: tipo.nombre,
      cantidad: tipo.normas.length
    }));

    const totalNormas = detalleTipos.reduce((acc, curr) => acc + curr.cantidad, 0);

    res.json({
      totalNormas,
      detalleTipos
    });
  } catch (error) {
    console.error('Error en obtenerResumenRequisitos:', error);
    res.status(500).json({ error: 'Error al obtener resumen de requisitos' });
  }
}
